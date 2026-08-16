import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;

import 'package:instaflow/core/api/api_client.dart';
import 'package:instaflow/core/api/api_error.dart';
import 'package:instaflow/core/config/app_config.dart';
import 'package:instaflow/core/health/health_api.dart';
import 'package:instaflow/features/user/user_api.dart';

void main() {
  final config = AppConfig(
    apiBaseUrl: 'http://localhost:5000/api/v1/',
    clerkPublishableKey: '',
    environment: 'test',
    enableMockData: false,
    mockDelayMs: 0,
  );

  test('decodes the backend success envelope and builds the base URL',
      () async {
    late http.BaseRequest request;
    final client = ApiClient(
      config: config,
      httpClient: _FakeHttpClient((incoming) {
        request = incoming;
        return _jsonResponse(200, {
          'success': true,
          'data': {
            'status': 'UP',
            'database': {'status': 'healthy', 'latencyMs': 8},
            'queue': {'status': 'not_configured'},
          },
          'meta': {},
        });
      }),
    );

    final result = await HealthApi(client: client).check();

    expect(result.isUp, isTrue);
    expect(result.databaseLatencyMs, equals(8));
    expect(request.method, equals('GET'));
    expect(
        request.url.toString(), equals('http://localhost:5000/api/v1/health'));
    expect(request.headers['authorization'], isNull);
  });

  test('injects a future bearer token without coupling to Clerk', () async {
    late http.BaseRequest request;
    final client = ApiClient(
      config: config,
      accessTokenProvider: () async => 'session-token',
      httpClient: _FakeHttpClient((incoming) {
        request = incoming;
        return _jsonResponse(200, {
          'success': true,
          'data': {'ok': true}
        });
      }),
    );

    await client.get<Map<String, dynamic>>('/health',
        decode: (data) => Map<String, dynamic>.from(data as Map));

    expect(request.headers['authorization'], equals('Bearer session-token'));
  });

  test('maps the backend error envelope to a safe typed error', () async {
    final client = ApiClient(
      config: config,
      httpClient: _FakeHttpClient((_) => _jsonResponse(422, {
            'success': false,
            'error': {
              'code': 'VALIDATION_ERROR',
              'message': 'Request validation failed.',
              'requestId': 'request-123',
              'details': [
                {
                  'path': ['replyMessage'],
                  'message': 'Required.'
                },
              ],
            },
          })),
    );

    await expectLater(
      client.get<Object?>('/health', decode: (data) => data),
      throwsA(isA<ApiError>()
          .having((error) => error.code, 'code', ApiErrorCode.validationError)
          .having(
            (error) => error.fieldErrors['replyMessage'],
            'field error',
            'Required.',
          )),
    );
  });

  test('maps timeout, invalid JSON, and transport errors safely', () async {
    final timeoutClient = ApiClient(
      config: config,
      timeout: const Duration(milliseconds: 5),
      httpClient: _FakeHttpClient((_) async {
        await Future<void>.delayed(const Duration(milliseconds: 30));
        return _jsonResponse(200, {'success': true, 'data': {}});
      }),
    );
    final invalidJsonClient = ApiClient(
      config: config,
      httpClient: _FakeHttpClient((_) => http.Response('not-json', 200)),
    );
    final offlineClient = ApiClient(
      config: config,
      httpClient:
          _FakeHttpClient((_) => throw const SocketException('offline')),
    );

    await expectLater(
        timeoutClient.get<Object?>('/health', decode: (data) => data),
        throwsA(isA<ApiError>()
            .having((e) => e.code, 'code', ApiErrorCode.timeout)));
    await expectLater(
        invalidJsonClient.get<Object?>('/health', decode: (data) => data),
        throwsA(isA<ApiError>()
            .having((e) => e.code, 'code', ApiErrorCode.invalidResponse)));
    await expectLater(
        offlineClient.get<Object?>('/health', decode: (data) => data),
        throwsA(isA<ApiError>()
            .having((e) => e.code, 'code', ApiErrorCode.networkOffline)));
  });

  test('health DTO accepts the prototype response without a queue', () {
    final health = HealthSnapshot.fromJson({
      'status': 'UP',
      'database': {'status': 'healthy'},
    });

    expect(health.isUp, isTrue);
    expect(health.queueStatus, equals('not_configured'));
  });

  test('health DTO rejects missing database data', () {
    expect(
        () => HealthSnapshot.fromJson({'status': 'UP'}), throwsFormatException);
  });

  test('UserApi calls /me and parses the protected user envelope', () async {
    late http.BaseRequest request;
    final client = ApiClient(
      config: config,
      accessTokenProvider: () async => 'clerk-session-token',
      httpClient: _FakeHttpClient((incoming) {
        request = incoming;
        return _jsonResponse(200, {
          'success': true,
          'data': {
            'user': {
              'id': 'local-user-1',
              'primaryEmail': 'maya@example.com',
              'displayName': 'Maya Chen',
              'avatarUrl': null,
            },
            'onboarding': {
              'instagramConnected': false,
              'canCreateAutomation': false,
            },
          },
          'meta': {},
        });
      }),
    );

    final result = await UserApi(client: client).getMe();

    expect(request.url.path, equals('/api/v1/me'));
    expect(
        request.headers['authorization'], equals('Bearer clerk-session-token'));
    expect(result.user.id, equals('local-user-1'));
    expect(result.user.primaryEmail, equals('maya@example.com'));
    expect(result.onboarding.instagramConnected, isFalse);
  });

  test('UserApi preserves protected auth and invalid-response failures',
      () async {
    final unauthorizedClient = ApiClient(
      config: config,
      httpClient: _FakeHttpClient((_) => _jsonResponse(401, {
            'success': false,
            'error': {'code': 'UNAUTHORIZED', 'message': 'Session expired.'},
          })),
    );
    final invalidClient = ApiClient(
      config: config,
      httpClient: _FakeHttpClient((_) => _jsonResponse(200, {
            'success': true,
            'data': {'user': {}},
          })),
    );

    await expectLater(
      UserApi(client: unauthorizedClient).getMe(),
      throwsA(isA<ApiError>()
          .having((error) => error.isUnauthorized, 'unauthorized', isTrue)),
    );
    await expectLater(
      UserApi(client: invalidClient).getMe(),
      throwsA(isA<FormatException>()),
    );
  });

  test('CurrentUser uses email local-part and generic fallbacks', () {
    const fromEmail = CurrentUser(
      user: UserProfile(id: 'user-1', primaryEmail: 'sneha@example.com'),
      onboarding: OnboardingState(
        instagramConnected: false,
        canCreateAutomation: false,
      ),
    );
    const withoutIdentity = CurrentUser(
      user: UserProfile(id: 'user-2'),
      onboarding: OnboardingState(
        instagramConnected: false,
        canCreateAutomation: false,
      ),
    );

    expect(fromEmail.displayNameOrFallback, equals('sneha'));
    expect(fromEmail.emailOrFallback, equals('sneha@example.com'));
    expect(withoutIdentity.displayNameOrFallback, equals('there'));
    expect(withoutIdentity.emailOrFallback, equals('Email unavailable'));
  });
}

http.Response _jsonResponse(int statusCode, Map<String, dynamic> body) {
  return http.Response(jsonEncode(body), statusCode,
      headers: {'content-type': 'application/json'});
}

class _FakeHttpClient extends http.BaseClient {
  _FakeHttpClient(this.handler);

  final FutureOr<http.Response> Function(http.BaseRequest request) handler;

  @override
  Future<http.StreamedResponse> send(http.BaseRequest request) async {
    final response = await handler(request);
    return http.StreamedResponse(
      Stream<List<int>>.value(response.bodyBytes),
      response.statusCode,
      headers: response.headers,
      reasonPhrase: response.reasonPhrase,
      request: request,
    );
  }
}
