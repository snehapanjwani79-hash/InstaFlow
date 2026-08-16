import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/testing.dart';
import 'package:instaflow/core/api/api_client.dart';
import 'package:instaflow/core/config/app_config.dart';
import 'package:instaflow/features/instagram/instagram_api.dart';
import 'package:instaflow/features/instagram/instagram_models.dart';
import 'package:instaflow/features/instagram/post_picker_screen.dart';
import 'package:instaflow/shared/models/paged_result.dart';

const account = InstagramAccountModel(
  id: '8cccb6c1-bd16-4395-8f1d-2fcd8e53e69a',
  username: 'real.creator',
  displayName: 'real.creator',
  status: AccountStatus.connected,
);

void main() {
  testWidgets('Post Picker shows real account and returns Meta media ID',
      (tester) async {
    final api = _FakeInstagramApi();
    await tester.pumpWidget(
      ProviderScope(
        overrides: [instagramApiProvider.overrideWithValue(api)],
        child: const MaterialApp(home: _PickerHarness()),
      ),
    );

    await tester.tap(find.text('Open picker'));
    await tester.pumpAndSettle();
    expect(find.text('@real.creator • Eligible media'), findsOneWidget);

    await tester.tap(find.byKey(const ValueKey('post-meta-media-123')));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Use selected post'));
    await tester.pumpAndSettle();

    expect(find.text('meta-media-123'), findsOneWidget);
    expect(api.accountIds, [account.id]);
  });
}

class _PickerHarness extends StatefulWidget {
  const _PickerHarness();

  @override
  State<_PickerHarness> createState() => _PickerHarnessState();
}

class _PickerHarnessState extends State<_PickerHarness> {
  String? selectedId;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Column(
        children: [
          TextButton(
            onPressed: () async {
              final selected = await Navigator.of(context).push<PostMediaModel>(
                MaterialPageRoute(
                  builder: (_) => const PostPickerScreen(account: account),
                ),
              );
              setState(() => selectedId = selected?.id);
            },
            child: const Text('Open picker'),
          ),
          if (selectedId != null) Text(selectedId!),
        ],
      ),
    );
  }
}

class _FakeInstagramApi extends InstagramApi {
  _FakeInstagramApi()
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

  final List<String> accountIds = [];

  @override
  Future<PagedResult<PostMediaModel>> listMedia({
    required String accountId,
    String? cursor,
    int limit = 20,
  }) async {
    accountIds.add(accountId);
    return const PagedResult(items: [
      PostMediaModel(
        id: 'meta-media-123',
        caption: 'A real post',
        mediaType: MediaType.image,
      ),
    ]);
  }
}
