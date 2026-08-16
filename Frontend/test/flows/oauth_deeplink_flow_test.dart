import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:http/testing.dart';
import 'package:instaflow/core/api/api_client.dart';
import 'package:instaflow/core/config/app_config.dart';
import 'package:instaflow/features/bootstrap/bootstrap_controller.dart';
import 'package:instaflow/features/instagram/instagram_api.dart';
import 'package:instaflow/features/instagram/instagram_controller.dart';
import 'package:instaflow/features/instagram/instagram_models.dart';

void main() {
  group('OAuth Deep-link Flow Test', () {
    test(
        'Simulates OAuth callback completion, deep link one-time consumption, and account state settling',
        () async {
      final container = ProviderContainer(overrides: [
        instagramApiProvider.overrideWithValue(_FakeInstagramApi())
      ]);
      addTearDown(container.dispose);

      // 1. Ingest incoming deep link on bootstrap
      final bootstrapNotifier = container.read(bootstrapProvider.notifier);
      await bootstrapNotifier.resolveSession(
        incomingDeepLink: 'instaflow://oauth/callback?code=mock_oauth_code_xyz',
      );

      // 2. Consume deep link exactly once
      final consumedLink = bootstrapNotifier.consumeDeepLink();
      expect(consumedLink, contains('mock_oauth_code_xyz'));

      final secondAttempt = bootstrapNotifier.consumeDeepLink();
      expect(secondAttempt, isNull);

      // 3. Complete OAuth exchange in Instagram controller
      await container
          .read(instagramAccountsProvider.notifier)
          .completeOAuth('mock_oauth_code_xyz');

      final accounts = await container.read(instagramAccountsProvider.future);
      expect(accounts.isNotEmpty, isTrue);
      expect(accounts.first.status, equals(AccountStatus.connected));
    });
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
            username: 'connected',
            displayName: 'Connected',
            status: AccountStatus.connected),
      ];
}
