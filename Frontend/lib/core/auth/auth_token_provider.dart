import 'package:clerk_flutter/clerk_flutter.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import 'clerk_auth_service.dart';

typedef AuthTokenProvider = Future<String?> Function();

final clerkAuthStateProvider = Provider<ClerkAuthState?>((ref) => null);

final clerkAuthServiceProvider = Provider<ClerkAuthService>((ref) {
  return ClerkAuthService(ref.watch(clerkAuthStateProvider));
});

final authTokenProvider = Provider<AuthTokenProvider>((ref) {
  return ref.watch(clerkAuthServiceProvider).currentSessionToken;
});

/// Runtime authentication is explicitly enabled by `main.dart`. Keeping the
/// default false preserves deterministic widget/unit tests without making a
/// production build silently fall back to fake auth.
final runtimeAuthRequiredProvider = Provider<bool>((ref) => false);
