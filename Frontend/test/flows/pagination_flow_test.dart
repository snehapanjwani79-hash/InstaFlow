import 'dart:async';

import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/testing.dart';
import 'package:instaflow/core/api/api_client.dart';
import 'package:instaflow/core/config/app_config.dart';
import 'package:instaflow/features/instagram/instagram_api.dart';
import 'package:instaflow/features/instagram/instagram_controller.dart';
import 'package:instaflow/features/instagram/instagram_models.dart';
import 'package:instaflow/shared/models/paged_result.dart';

void main() {
  test('pagination appends unique media and prevents concurrent load more',
      () async {
    final secondPage = Completer<PagedResult<PostMediaModel>>();
    final api = _FakeInstagramApi(secondPage);
    final container = ProviderContainer(overrides: [
      instagramApiProvider.overrideWithValue(api),
    ]);
    addTearDown(container.dispose);

    final first = await container.read(postMediaProvider('account-1').future);
    expect(first.items.map((item) => item.id), ['media-1']);

    final notifier = container.read(postMediaProvider('account-1').notifier);
    final loadA = notifier.loadMore();
    final loadB = notifier.loadMore();
    expect(api.calls, 2);

    secondPage.complete(const PagedResult(
      items: [
        PostMediaModel(id: 'media-1', mediaType: MediaType.image),
        PostMediaModel(id: 'media-2', mediaType: MediaType.video),
      ],
    ));
    await Future.wait([loadA, loadB]);

    final result = container.read(postMediaProvider('account-1')).requireValue;
    expect(result.items.map((item) => item.id), ['media-1', 'media-2']);
    expect(result.hasMore, isFalse);
  });
}

class _FakeInstagramApi extends InstagramApi {
  _FakeInstagramApi(this.secondPage)
      : super(
          client: ApiClient(
            config: const AppConfig(
              apiBaseUrl: 'https://example.test/api/v1',
              clerkPublishableKey: '',
              environment: 'test',
            ),
            httpClient: MockClient((_) async => throw UnimplementedError()),
          ),
        );

  final Completer<PagedResult<PostMediaModel>> secondPage;
  int calls = 0;

  @override
  Future<PagedResult<PostMediaModel>> listMedia({
    required String accountId,
    String? cursor,
    int limit = 20,
  }) {
    calls++;
    if (cursor == null) {
      return Future.value(const PagedResult(
        items: [PostMediaModel(id: 'media-1', mediaType: MediaType.image)],
        nextCursor: 'next-page',
        hasMore: true,
      ));
    }
    return secondPage.future;
  }
}
