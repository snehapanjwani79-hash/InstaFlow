import 'package:clerk_flutter/clerk_flutter.dart';
import 'package:flutter/foundation.dart';

import '../logging/redaction.dart';

/// Small boundary around the Clerk SDK. UI and networking never depend on the
/// SDK object directly; tests can leave this service unavailable or override
/// its provider with a fake.
class ClerkAuthService {
  const ClerkAuthService(this.authState);

  final ClerkAuthState? authState;

  bool get isAvailable => authState != null;
  bool get isSignedIn => authState?.isSignedIn ?? false;

  Future<String?> currentSessionToken() async {
    final state = authState;
    if (state == null || !state.isSignedIn) return null;

    try {
      return (await state.sessionToken()).jwt;
    } catch (error) {
      Redaction.safeLog(
          'Clerk session token unavailable: ${error.runtimeType}');
      return null;
    }
  }

  ClerkSessionData? currentSession() {
    final user = authState?.user;
    if (user == null) return null;
    return ClerkSessionData(
      userId: user.id,
      email: user.email ?? '',
      displayName: user.name,
      avatarUrl: user.imageUrl ?? user.profileImageUrl,
    );
  }

  Future<void> signOut() async {
    final state = authState;
    if (state == null) return;
    await state.signOut();
  }

  void addListener(VoidCallback listener) => authState?.addListener(listener);

  void removeListener(VoidCallback listener) =>
      authState?.removeListener(listener);
}

@immutable
class ClerkSessionData {
  const ClerkSessionData({
    required this.userId,
    required this.email,
    required this.displayName,
    this.avatarUrl,
  });

  final String userId;
  final String email;
  final String displayName;
  final String? avatarUrl;
}
