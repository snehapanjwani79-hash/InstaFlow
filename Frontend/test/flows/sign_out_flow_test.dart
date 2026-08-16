import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:instaflow/core/auth/clerk_session_provider.dart';
import 'package:instaflow/features/bootstrap/bootstrap_controller.dart';

void main() {
  group('Sign-Out Flow Test', () {
    test('Simulates sign-out from settings -> session invalidation -> resolver routing to auth', () async {
      final container = ProviderContainer();

      // Ensure initially authenticated
      final sessionNotifier = container.read(clerkSessionProvider.notifier);
      expect(container.read(clerkSessionProvider).isAuthenticated, isTrue);

      // Perform sign-out
      await sessionNotifier.signOut();

      final updatedSession = container.read(clerkSessionProvider);
      expect(updatedSession.isAuthenticated, isFalse);
      expect(updatedSession.userId, isEmpty);

      // Resolve session again
      final bootstrapNotifier = container.read(bootstrapProvider.notifier);
      await bootstrapNotifier.resolveSession();

      final state = container.read(bootstrapProvider);
      expect(state.status, equals(BootstrapStatus.unauthenticated));
    });
  });
}
