import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:instaflow/core/auth/clerk_session_provider.dart';
import 'package:instaflow/features/bootstrap/bootstrap_controller.dart';
import 'package:instaflow/features/instagram/instagram_controller.dart';
import 'package:instaflow/features/instagram/instagram_models.dart';

void main() {
  group('Bootstrap Controller & Routing Logic Tests', () {
    test('Unauthenticated session transitions to unauthenticated status', () async {
      final container = ProviderContainer(
        overrides: [
          clerkSessionProvider.overrideWith((ref) => ClerkSessionNotifier()..signOut()),
        ],
      );

      final notifier = container.read(bootstrapProvider.notifier);
      await notifier.resolveSession();

      final state = container.read(bootstrapProvider);
      expect(state.status, equals(BootstrapStatus.unauthenticated));
    });

    test('Expired session transitions to unauthenticated status', () async {
      final container = ProviderContainer(
        overrides: [
          clerkSessionProvider.overrideWith((ref) => ClerkSessionNotifier()..expireSession()),
        ],
      );

      final notifier = container.read(bootstrapProvider.notifier);
      await notifier.resolveSession();

      final state = container.read(bootstrapProvider);
      expect(state.status, equals(BootstrapStatus.unauthenticated));
    });

    test('Authenticated user with no Instagram accounts transitions to noAccount status', () async {
      final container = ProviderContainer(
        overrides: [
          instagramAccountsProvider.overrideWith(() => _EmptyAccountsNotifier()),
        ],
      );

      final notifier = container.read(bootstrapProvider.notifier);
      await notifier.resolveSession();

      final state = container.read(bootstrapProvider);
      expect(state.status, equals(BootstrapStatus.noAccount));
    });

    test('Deep link is consumed exactly once', () {
      final container = ProviderContainer();
      final notifier = container.read(bootstrapProvider.notifier);

      container.read(bootstrapProvider.notifier).resolveSession(
        incomingDeepLink: '/instagram/callback',
      );

      final link1 = notifier.consumeDeepLink();
      expect(link1, equals('/instagram/callback'));

      final link2 = notifier.consumeDeepLink();
      expect(link2, isNull);
    });
  });
}

class _EmptyAccountsNotifier extends AsyncNotifier<List<InstagramAccountModel>>
    implements InstagramAccountsNotifier {
  @override
  Future<List<InstagramAccountModel>> build() async => [];

  @override
  Future<void> completeOAuth(String code) async {}

  @override
  Future<void> disconnect(String accountId) async {}

  @override
  Future<void> reconnect(String accountId) async {}
}
