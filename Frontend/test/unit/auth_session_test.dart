import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import 'package:instaflow/core/auth/auth_token_provider.dart';
import 'package:instaflow/core/auth/clerk_auth_service.dart';
import 'package:instaflow/core/auth/clerk_session_provider.dart';
import 'package:instaflow/core/api/api_client.dart';
import 'package:instaflow/core/api/api_error.dart';
import 'package:instaflow/core/config/app_config.dart';
import 'package:instaflow/core/health/health_api.dart';
import 'package:instaflow/features/bootstrap/bootstrap_controller.dart';
import 'package:instaflow/features/user/user_api.dart';

void main() {
  test('runtime session restores through an injected auth service', () async {
    final fake = _FakeAuthService(
      token: 'session-token',
      session: const ClerkSessionData(
        userId: 'clerk-user-1',
        email: 'maya@example.com',
        displayName: 'Maya Chen',
      ),
    );
    final container = ProviderContainer(
      overrides: [
        runtimeAuthRequiredProvider.overrideWithValue(true),
        clerkAuthServiceProvider.overrideWithValue(fake),
      ],
    );
    addTearDown(container.dispose);

    await Future<void>.delayed(Duration.zero);

    expect(container.read(clerkSessionProvider).isAuthenticated, isTrue);
    expect(container.read(clerkSessionProvider).userId, equals('clerk-user-1'));
    expect(await container.read(authTokenProvider)(), equals('session-token'));
  });

  test(
      'missing token is represented as signed out without an auth header source',
      () async {
    final fake = _FakeAuthService(token: null, session: null);
    final container = ProviderContainer(
      overrides: [
        runtimeAuthRequiredProvider.overrideWithValue(true),
        clerkAuthServiceProvider.overrideWithValue(fake),
      ],
    );
    addTearDown(container.dispose);

    await Future<void>.delayed(Duration.zero);

    expect(container.read(clerkSessionProvider).isAuthenticated, isFalse);
    expect(await container.read(authTokenProvider)(), isNull);
  });

  test('sign out delegates to the injected auth service and clears app state',
      () async {
    final fake = _FakeAuthService(
      token: 'session-token',
      session: const ClerkSessionData(
        userId: 'clerk-user-1',
        email: 'maya@example.com',
        displayName: 'Maya Chen',
      ),
    );
    final container = ProviderContainer(
      overrides: [
        runtimeAuthRequiredProvider.overrideWithValue(true),
        clerkAuthServiceProvider.overrideWithValue(fake),
      ],
    );
    addTearDown(container.dispose);

    await Future<void>.delayed(Duration.zero);
    await container.read(clerkSessionProvider.notifier).signOut();

    expect(fake.signOutCalls, equals(1));
    expect(container.read(clerkSessionProvider).isAuthenticated, isFalse);
  });

  test('runtime bootstrap uses the protected current-user onboarding result',
      () async {
    final fake = _FakeAuthService(
      token: 'session-token',
      session: const ClerkSessionData(
        userId: 'clerk-user-1',
        email: 'maya@example.com',
        displayName: 'Maya Chen',
      ),
    );
    final container = ProviderContainer(
      overrides: [
        runtimeAuthRequiredProvider.overrideWithValue(true),
        clerkAuthServiceProvider.overrideWithValue(fake),
        healthApiProvider.overrideWithValue(_FakeHealthApi()),
        currentUserProvider.overrideWith((ref) async => const CurrentUser(
              user: UserProfile(id: 'local-user-1'),
              onboarding: OnboardingState(
                instagramConnected: false,
                canCreateAutomation: false,
              ),
            )),
      ],
    );
    addTearDown(container.dispose);

    await Future<void>.delayed(Duration.zero);
    await container.read(bootstrapProvider.notifier).resolveSession();

    expect(container.read(bootstrapProvider).status, BootstrapStatus.noAccount);
  });

  test('runtime bootstrap reports backend transport failures', () async {
    final container = ProviderContainer(
      overrides: [
        runtimeAuthRequiredProvider.overrideWithValue(true),
        healthApiProvider.overrideWithValue(
          _FakeHealthApi(error: ApiError.offline()),
        ),
      ],
    );
    addTearDown(container.dispose);

    await container.read(bootstrapProvider.notifier).resolveSession();

    expect(container.read(bootstrapProvider).status, BootstrapStatus.error);
    expect(
      container.read(bootstrapProvider).errorMessage,
      "Can't reach the InstaFlow server. Check the backend connection.",
    );
  });
}

class _FakeHealthApi extends HealthApi {
  _FakeHealthApi({this.error}) : super(client: ApiClient(config: AppConfig.development));

  final ApiError? error;

  @override
  Future<HealthSnapshot> check() async {
    if (error != null) throw error!;
    return const HealthSnapshot(
      status: 'UP',
      databaseStatus: 'healthy',
      queueStatus: 'not_configured',
    );
  }
}

class _FakeAuthService extends ClerkAuthService {
  _FakeAuthService({required this.token, required this.session}) : super(null);

  final String? token;
  final ClerkSessionData? session;
  int signOutCalls = 0;

  @override
  bool get isAvailable => true;

  @override
  bool get isSignedIn => session != null;

  @override
  Future<String?> currentSessionToken() async => token;

  @override
  ClerkSessionData? currentSession() => session;

  @override
  Future<void> signOut() async {
    signOutCalls++;
  }
}
