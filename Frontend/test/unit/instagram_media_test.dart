import 'dart:convert';

import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:instaflow/core/api/api_client.dart';
import 'package:instaflow/core/api/api_error.dart';
import 'package:instaflow/core/config/app_config.dart';
import 'package:instaflow/features/instagram/instagram_api.dart';
import 'package:instaflow/features/instagram/instagram_models.dart';

const config = AppConfig(
  apiBaseUrl: 'https://example.test/api/v1',
  clerkPublishableKey: '',
  environment: 'test',
);

void main() {
  test('parses media DTO, nullable fields, types, and cursor', () async {
    final api = _api((request) async {
      expect(request.url.path,
          '/api/v1/instagram/accounts/internal-account-id/media');
      expect(request.url.queryParameters, {'limit': '20'});
      return _response({
        'media': [
          {
            'id': 'media-image',
            'caption': null,
            'mediaType': 'IMAGE',
            'mediaUrl': 'https://cdn.test/image.jpg',
            'thumbnailUrl': null,
            'permalink': null,
            'timestamp': '2026-08-16T10:20:30Z',
          },
          {
            'id': 'media-video',
            'mediaType': 'VIDEO',
            'mediaUrl': 'https://cdn.test/video.mp4',
            'thumbnailUrl': 'https://cdn.test/video.jpg',
          },
          {'id': 'future-media', 'mediaType': 'FUTURE_TYPE'},
        ],
        'nextCursor': 'meta-after-cursor',
      });
    });

    final result = await api.listMedia(accountId: 'internal-account-id');
    expect(result.items, hasLength(3));
    expect(result.items.first.mediaType, MediaType.image);
    expect(result.items.first.caption, isNull);
    expect(result.items.first.publishedAt, isNotNull);
    expect(result.items[1].displayUrl, 'https://cdn.test/video.jpg');
    expect(result.items[2].mediaType, MediaType.unknown);
    expect(result.nextCursor, 'meta-after-cursor');
    expect(result.hasMore, isTrue);
  });

  test('uses account ID and Meta cursor for the next page', () async {
    final api = _api((request) async {
      expect(request.url.queryParameters,
          {'limit': '7', 'cursor': 'opaque-cursor'});
      return _response({'media': [], 'nextCursor': null});
    });
    final result = await api.listMedia(
      accountId: 'account-uuid',
      cursor: 'opaque-cursor',
      limit: 7,
    );
    expect(result.items, isEmpty);
    expect(result.hasMore, isFalse);
  });

  test('maps reauth-required backend response', () async {
    final api = _api((_) async => http.Response(
          jsonEncode({
            'success': false,
            'error': {
              'code': 'REAUTH_REQUIRED',
              'message': 'Instagram account requires reconnection.',
            },
          }),
          409,
          headers: {'content-type': 'application/json'},
        ));

    await expectLater(
      api.listMedia(accountId: 'account-uuid'),
      throwsA(isA<ApiError>().having(
        (error) => error.code,
        'code',
        ApiErrorCode.reauthRequired,
      )),
    );
  });

  test('maps generic backend media errors safely', () async {
    final api = _api((_) async => http.Response(
          jsonEncode({
            'success': false,
            'error': {
              'code': 'META_PROVIDER_ERROR',
              'message': 'Instagram provider request failed.'
            },
          }),
          502,
          headers: {'content-type': 'application/json'},
        ));
    await expectLater(
      api.listMedia(accountId: 'account-uuid'),
      throwsA(isA<ApiError>().having(
        (error) => error.code,
        'code',
        ApiErrorCode.serverError,
      )),
    );
  });
}

InstagramApi _api(Future<http.Response> Function(http.Request) handler) {
  return InstagramApi(
    client: ApiClient(config: config, httpClient: MockClient(handler)),
  );
}

http.Response _response(Map<String, dynamic> data) {
  return http.Response(
    jsonEncode({'success': true, 'data': data, 'meta': {}}),
    200,
    headers: {'content-type': 'application/json'},
  );
}
