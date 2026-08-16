import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:http/http.dart' as http;
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../auth/auth_token_provider.dart';
import '../config/app_config.dart';
import '../logging/redaction.dart';
import 'api_error.dart';
import 'api_response.dart';

typedef AccessTokenProvider = Future<String?> Function();

final appConfigProvider = Provider<AppConfig>((ref) {
  return AppConfig.fromEnvironment().withBaseUrlOverride();
});

final apiClientProvider = Provider<ApiClient>((ref) {
  final config = ref.watch(appConfigProvider);
  return ApiClient(
    config: config,
    accessTokenProvider: ref.watch(authTokenProvider),
  );
});

/// Central HTTP boundary. Feature APIs own endpoint paths and DTO decoding;
/// this class owns transport, envelopes, headers, errors and future auth.
class ApiClient {
  ApiClient({
    required this.config,
    http.Client? httpClient,
    this.accessTokenProvider,
    Duration? timeout,
  })  : _httpClient = httpClient ?? http.Client(),
        _timeout = timeout ?? const Duration(seconds: 15);

  final AppConfig config;
  final http.Client _httpClient;
  final AccessTokenProvider? accessTokenProvider;
  final Duration _timeout;

  Future<ApiResponse<T>> get<T>(
    String path, {
    required T Function(dynamic data) decode,
    Map<String, dynamic>? query,
    Map<String, String>? headers,
  }) {
    return _send('GET', path, decode: decode, query: query, headers: headers);
  }

  Future<ApiResponse<T>> post<T>(
    String path, {
    required T Function(dynamic data) decode,
    Object? body,
    Map<String, dynamic>? query,
    Map<String, String>? headers,
  }) {
    return _send('POST', path,
        decode: decode, body: body, query: query, headers: headers);
  }

  Future<ApiResponse<T>> patch<T>(
    String path, {
    required T Function(dynamic data) decode,
    Object? body,
    Map<String, dynamic>? query,
    Map<String, String>? headers,
  }) {
    return _send('PATCH', path,
        decode: decode, body: body, query: query, headers: headers);
  }

  Future<ApiResponse<T>> put<T>(
    String path, {
    required T Function(dynamic data) decode,
    Object? body,
    Map<String, dynamic>? query,
    Map<String, String>? headers,
  }) {
    return _send('PUT', path,
        decode: decode, body: body, query: query, headers: headers);
  }

  Future<ApiResponse<T>> delete<T>(
    String path, {
    required T Function(dynamic data) decode,
    Object? body,
    Map<String, dynamic>? query,
    Map<String, String>? headers,
  }) {
    return _send('DELETE', path,
        decode: decode, body: body, query: query, headers: headers);
  }

  Future<ApiResponse<T>> _send<T>(
    String method,
    String path, {
    required T Function(dynamic data) decode,
    Object? body,
    Map<String, dynamic>? query,
    Map<String, String>? headers,
  }) async {
    final uri = _buildUri(path, query);
    final requestHeaders = <String, String>{
      'accept': 'application/json',
      if (body != null) 'content-type': 'application/json',
      ...?headers,
    };
    final token = await accessTokenProvider?.call();
    if (token != null && token.isNotEmpty) {
      requestHeaders['authorization'] = 'Bearer $token';
    }

    final request = http.Request(method, uri)..headers.addAll(requestHeaders);
    if (body != null) {
      request.body = jsonEncode(body);
    }
    Redaction.safeLog(
        'API $method $path with headers: ${Redaction.sanitizeHeaders(requestHeaders)}');

    http.Response response;
    try {
      response = await _httpClient
          .send(request)
          .then(http.Response.fromStream)
          .timeout(_timeout);
      Redaction.safeLog('API $method $path response: ${response.statusCode}');
    } on TimeoutException {
      throw ApiError.timeout();
    } on SocketException {
      throw ApiError.offline();
    } on http.ClientException {
      throw ApiError.offline();
    } catch (error) {
      Redaction.safeLog(
          'API transport failure for $path: ${error.runtimeType}');
      throw const ApiError(
          code: ApiErrorCode.unknown,
          message: 'Request failed. Please try again.');
    }

    dynamic decodedBody;
    try {
      decodedBody = response.body.isEmpty
          ? <String, dynamic>{}
          : jsonDecode(response.body);
    } on FormatException {
      throw const ApiError(
          code: ApiErrorCode.invalidResponse,
          message: 'The server returned an invalid response.');
    }

    if (response.statusCode < 200 || response.statusCode >= 300) {
      throw ApiError.fromResponse(response.statusCode, decodedBody,
          rawBody: response.body);
    }
    if (response.statusCode == 204) {
      return ApiResponse<T>(data: decode(null));
    }
    if (decodedBody is! Map ||
        decodedBody['success'] != true ||
        !decodedBody.containsKey('data')) {
      throw const ApiError(
          code: ApiErrorCode.invalidResponse,
          message: 'The server returned an invalid response.');
    }

    Redaction.safeLog('API $method $path response parsed successfully');

    final meta = decodedBody['meta'];
    return ApiResponse<T>(
      data: decode(decodedBody['data']),
      meta: meta is Map ? Map<String, dynamic>.from(meta) : const {},
    );
  }

  Uri _buildUri(String path, Map<String, dynamic>? query) {
    final base = Uri.parse(config.apiBaseUrl);
    final normalizedBase = base.path.endsWith('/')
        ? base.path.substring(0, base.path.length - 1)
        : base.path;
    final normalizedPath = path.startsWith('/') ? path : '/$path';
    final parameters = <String, String>{
      ...base.queryParameters,
      if (query != null)
        for (final entry in query.entries)
          if (entry.value != null) entry.key: entry.value.toString(),
    };
    return parameters.isEmpty
        ? base.replace(path: '$normalizedBase$normalizedPath')
        : base.replace(
            path: '$normalizedBase$normalizedPath',
            queryParameters: parameters);
  }

  /// Temporary compatibility shim for the existing mock-only feature APIs.
  /// New feature work must use get/post/patch/delete and injected fake clients.
  @Deprecated(
      'Use get/post/patch/delete. Existing feature mocks are not live transport.')
  Future<T> request<T>({
    required String endpoint,
    required Future<T> Function() mockHandler,
    Map<String, String>? headers,
  }) {
    Redaction.safeLog(
        'Legacy mock API request to $endpoint with headers: ${Redaction.sanitizeHeaders(headers)}');
    return mockHandler();
  }
}
