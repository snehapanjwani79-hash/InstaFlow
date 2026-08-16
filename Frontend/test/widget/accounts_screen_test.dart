import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:http/testing.dart';
import 'package:instaflow/core/api/api_client.dart';
import 'package:instaflow/core/config/app_config.dart';
import 'package:instaflow/features/instagram/accounts_screen.dart';
import 'package:instaflow/features/instagram/instagram_api.dart';
import 'package:instaflow/features/instagram/instagram_models.dart';

void main() {
  testWidgets(
      'AccountsScreen renders account list, status badges, and connect action',
      (tester) async {
    await tester.binding.setSurfaceSize(const Size(360, 800));
    addTearDown(() => tester.binding.setSurfaceSize(null));

    await tester.pumpWidget(
      ProviderScope(
        overrides: [
          instagramApiProvider.overrideWithValue(_FakeInstagramApi())
        ],
        child: MaterialApp(
          home: AccountsScreen(),
        ),
      ),
    );

    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);

    expect(find.text('Instagram accounts'), findsOneWidget);
    expect(find.text('@studio.maya'), findsOneWidget);
    expect(find.text('@maya.archive'), findsOneWidget);
    expect(find.text('Choose posts'), findsOneWidget);
    expect(find.text('Reconnect'), findsOneWidget);
    expect(find.text('Disconnect'), findsOneWidget);
    expect(find.text('Connect Instagram'), findsOneWidget);
  });
}

class _FakeInstagramApi extends InstagramApi {
  _FakeInstagramApi()
      : super(
            client: ApiClient(
                config: const AppConfig(
                    apiBaseUrl: 'https://example.test',
                    clerkPublishableKey: '',
                    environment: 'test'),
                httpClient:
                    MockClient((_) async => throw UnimplementedError())));

  @override
  Future<List<InstagramAccountModel>> listAccounts() async => const [
        InstagramAccountModel(
            id: 'account-1',
            username: 'studio.maya',
            displayName: 'Studio Maya',
            status: AccountStatus.connected),
        InstagramAccountModel(
            id: 'account-2',
            username: 'maya.archive',
            displayName: 'Maya Archive',
            status: AccountStatus.reauthRequired,
            isConnected: false),
      ];
}
