import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../logging/redaction.dart';
import 'auth_token_provider.dart';
import 'clerk_auth_exception.dart';
import 'clerk_auth_service.dart';

enum ClerkSessionStatus {
  unknown,
  loading,
  signedOut,
  signedIn,
  error,
}

/// Safe app-facing session state. The Clerk token is intentionally absent.
@immutable
class ClerkSession {
  const ClerkSession({
    required this.userId,
    required this.email,
    required this.displayName,
    this.avatarUrl,
    required this.isAuthenticated,
    required this.isExpired,
    this.status = ClerkSessionStatus.signedOut,
    this.errorMessage,
  });

  final String userId;
  final String email;
  final String displayName;
  final String? avatarUrl;
  final bool isAuthenticated;
  final bool isExpired;
  final ClerkSessionStatus status;
  final String? errorMessage;

  static const unknown = ClerkSession(
    userId: '',
    email: '',
    displayName: '',
    isAuthenticated: false,
    isExpired: false,
    status: ClerkSessionStatus.unknown,
  );

  static const unauthenticated = ClerkSession(
    userId: '',
    email: '',
    displayName: '',
    isAuthenticated: false,
    isExpired: false,
    status: ClerkSessionStatus.signedOut,
  );

  /// Test-only fixture retained behind the injected fake notifier path.
  static const mockMaya = ClerkSession(
    userId: 'user_maya_clerk_01',
    email: 'maya@example.com',
    displayName: 'Maya Chen',
    isAuthenticated: true,
    isExpired: false,
    status: ClerkSessionStatus.signedIn,
  );

  ClerkSession copyWith({
    String? userId,
    String? email,
    String? displayName,
    String? avatarUrl,
    bool? isAuthenticated,
    bool? isExpired,
    ClerkSessionStatus? status,
    String? errorMessage,
    bool clearError = false,
  }) {
    return ClerkSession(
      userId: userId ?? this.userId,
      email: email ?? this.email,
      displayName: displayName ?? this.displayName,
      avatarUrl: avatarUrl ?? this.avatarUrl,
      isAuthenticated: isAuthenticated ?? this.isAuthenticated,
      isExpired: isExpired ?? this.isExpired,
      status: status ?? this.status,
      errorMessage: clearError ? null : (errorMessage ?? this.errorMessage),
    );
  }

  @override
  String toString() =>
      'ClerkSession(userId: $userId, email: $email, authenticated: $isAuthenticated, expired: $isExpired)';
}

/// Riverpod-facing session controller. A null service means the deterministic
/// test fake; production enables the real service explicitly from main.dart.
class ClerkSessionNotifier extends StateNotifier<ClerkSession> {
  ClerkSessionNotifier({ClerkAuthService? authService})
      : _authService = authService,
        super(authService == null
            ? ClerkSession.mockMaya
            : ClerkSession.unknown) {
    _authService?.addListener(_syncFromClerk);
    if (_authService != null) restoreSession();
  }

  final ClerkAuthService? _authService;

  Future<void> restoreSession() async {
    if (_authService == null) return;
    state =
        state.copyWith(status: ClerkSessionStatus.loading, clearError: true);
    try {
      _syncFromClerk();
      if (!_authService!.isAvailable) {
        state = state.copyWith(
          status: ClerkSessionStatus.error,
          errorMessage: 'Clerk authentication is not configured.',
        );
      }
    } catch (_) {
      state = state.copyWith(
        status: ClerkSessionStatus.error,
        errorMessage: 'Unable to restore your session.',
      );
    }
  }

  void _syncFromClerk() {
    final service = _authService;
    if (service == null) return;
    final session = service.currentSession();
    if (session == null) {
      state = ClerkSession.unauthenticated;
      return;
    }
    state = ClerkSession(
      userId: session.userId,
      email: session.email,
      displayName: session.displayName,
      avatarUrl: session.avatarUrl,
      isAuthenticated: true,
      isExpired: false,
      status: ClerkSessionStatus.signedIn,
    );
  }

  /// Test fake entry point. Real runtime sign-in is handled by Clerk's
  /// supported authentication widget, which updates the shared auth state.
  Future<void> signInWithClerk({String? email, String? displayName}) async {
    if (_authService != null) {
      throw const ClerkAuthException(
          'Use the Clerk authentication UI to sign in.');
    }
    Redaction.safeLog('Fake Clerk session sign-in requested for $email');
    state = ClerkSession(
      userId: 'user_maya_clerk_01',
      email: email ?? 'maya@example.com',
      displayName: displayName ?? 'Maya Chen',
      isAuthenticated: true,
      isExpired: false,
      status: ClerkSessionStatus.signedIn,
    );
  }

  Future<void> signOut() async {
    if (_authService != null) await _authService!.signOut();
    Redaction.safeLog('Clerk session sign-out requested');
    state = ClerkSession.unauthenticated;
  }

  void expireSession() {
    Redaction.safeLog('Clerk session marked as expired');
    state = state.copyWith(
      isExpired: true,
      isAuthenticated: false,
      status: ClerkSessionStatus.signedOut,
    );
  }

  /// Local projection until the profile PATCH slice is added.
  void updateProfile({String? displayName, String? avatarUrl}) {
    state = state.copyWith(
      displayName: displayName ?? state.displayName,
      avatarUrl: avatarUrl ?? state.avatarUrl,
    );
  }

  @override
  void dispose() {
    _authService?.removeListener(_syncFromClerk);
    super.dispose();
  }
}

final clerkSessionProvider =
    StateNotifierProvider<ClerkSessionNotifier, ClerkSession>((ref) {
  final useRuntimeAuth = ref.watch(runtimeAuthRequiredProvider);
  return ClerkSessionNotifier(
    authService: useRuntimeAuth ? ref.watch(clerkAuthServiceProvider) : null,
  );
});
