import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:http/testing.dart';
import 'package:instaflow/core/api/api_client.dart';
import 'package:instaflow/core/config/app_config.dart';
import 'package:instaflow/core/auth/clerk_session_provider.dart';
import 'package:instaflow/features/bootstrap/bootstrap_controller.dart';
import 'package:instaflow/features/instagram/instagram_api.dart';
import 'package:instaflow/features/instagram/instagram_models.dart';

void main() {
  group('Auth Bootstrap Flow Test', () {
    test(
        'Simulates user sign-in through Clerk -> Session Resolver -> Ready status',
        () async {
      final container = ProviderContainer(
        overrides: [
          clerkSessionProvider
              .overrideWith((ref) => ClerkSessionNotifier()..signOut()),
          instagramApiProvider.overrideWithValue(_FakeInstagramApi()),
        ],
      );

      // Verify initially unauthenticated
      expect(container.read(clerkSessionProvider).isAuthenticated, isFalse);

      // Perform Clerk sign-in
      await container.read(clerkSessionProvider.notifier).signInWithClerk(
            email: 'maya@example.com',
            displayName: 'Maya Chen',
          );

      expect(container.read(clerkSessionProvider).isAuthenticated, isTrue);

      // Bootstrap resolver picks up valid session and moves to ready
      await container.read(bootstrapProvider.notifier).resolveSession();
      final bootstrapState = container.read(bootstrapProvider);

      expect(bootstrapState.status, equals(BootstrapStatus.ready));
      expect(bootstrapState.isCompleted, isTrue);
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
