import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../core/api/api_client.dart';
import '../../core/api/api_error.dart';
import '../../shared/models/paged_result.dart';
import 'instagram_models.dart';

final instagramApiProvider = Provider<InstagramApi>((ref) {
  return InstagramApi(client: ref.watch(apiClientProvider));
});

/// Instagram API HTTP contract.
class InstagramApi {
  InstagramApi({required this.client});

  final ApiClient client;

  /// Lists connected Instagram accounts.
  Future<List<InstagramAccountModel>> listAccounts() async {
    final response = await client.get<List<InstagramAccountModel>>(
      '/instagram/accounts',
      decode: (data) {
        final accounts = data is Map ? data['accounts'] : null;
        if (accounts is! List) return const <InstagramAccountModel>[];
        return accounts
            .whereType<Map>()
            .map((account) => InstagramAccountModel.fromApi(
                  Map<String, dynamic>.from(account),
                ))
            .toList(growable: false);
      },
    );
    return response.data;
  }

  /// Initiates OAuth connection URL for adding a new Instagram account.
  Future<String> startConnect({
    String returnRoute = 'instaflow://oauth/instagram',
  }) async {
    final response = await client.post<String>(
      '/instagram/oauth/start',
      body: {'returnRoute': returnRoute},
      decode: _decodeAuthorizationUrl,
    );
    return response.data;
  }

  /// Reconnects an account requiring reauthentication.
  Future<String> reconnectAccount(
      {required String accountId,
      String returnRoute = 'instaflow://oauth/instagram'}) async {
    final response = await client.post<String>(
      '/instagram/accounts/$accountId/reconnect',
      body: {'returnRoute': returnRoute},
      decode: _decodeAuthorizationUrl,
    );
    return response.data;
  }

  /// Disconnects an Instagram account.
  Future<void> disconnectAccount({required String accountId}) async {
    await client.delete<Map<String, dynamic>>(
      '/instagram/accounts/$accountId',
      body: const {'confirm': true},
      decode: (data) =>
          data is Map ? Map<String, dynamic>.from(data) : const {},
    );
  }

  String _decodeAuthorizationUrl(dynamic data) {
    final authorizationUrl =
        data is Map ? data['authorizationUrl']?.toString() : null;
    if (authorizationUrl == null || authorizationUrl.isEmpty) {
      throw const ApiError(
        code: ApiErrorCode.invalidResponse,
        message: 'The server did not return an Instagram authorization URL.',
      );
    }
    return authorizationUrl;
  }

  /// Fetches media posts for the Post Picker screen.
  Future<PagedResult<PostMediaModel>> listMedia({
    required String accountId,
    String? cursor,
    int limit = 20,
  }) async {
    final response = await client.get<PagedResult<PostMediaModel>>(
      '/instagram/accounts/$accountId/media',
      query: {
        'limit': limit,
        if (cursor != null && cursor.isNotEmpty) 'cursor': cursor,
      },
      decode: (data) {
        if (data is! Map || data['media'] is! List) {
          throw const ApiError(
            code: ApiErrorCode.invalidResponse,
            message: 'The server returned invalid Instagram media.',
          );
        }
        final nextCursor = data['nextCursor']?.toString();
        return PagedResult(
          items: (data['media'] as List)
              .whereType<Map>()
              .map((item) => PostMediaModel.fromApi(
                    Map<String, dynamic>.from(item),
                  ))
              .toList(growable: false),
          nextCursor: nextCursor,
          hasMore: nextCursor != null && nextCursor.isNotEmpty,
        );
      },
    );
    return response.data;
  }
}
