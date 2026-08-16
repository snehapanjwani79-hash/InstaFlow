import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/api/api_client.dart';

@immutable
class CurrentUser {
  const CurrentUser({required this.user, required this.onboarding});

  final UserProfile user;
  final OnboardingState onboarding;

  String get displayNameOrFallback {
    final displayName = user.displayName?.trim();
    if (displayName != null && displayName.isNotEmpty) return displayName;

    final email = user.primaryEmail?.trim();
    if (email != null && email.isNotEmpty) {
      final localPart = email.split('@').first.trim();
      if (localPart.isNotEmpty) return localPart;
    }

    return 'there';
  }

  String get emailOrFallback {
    final email = user.primaryEmail?.trim();
    return email == null || email.isEmpty ? 'Email unavailable' : email;
  }

  factory CurrentUser.fromJson(dynamic value) {
    if (value is! Map || value['user'] is! Map || value['onboarding'] is! Map) {
      throw const FormatException('Current user response is incomplete.');
    }
    return CurrentUser(
      user: UserProfile.fromJson(value['user']),
      onboarding: OnboardingState.fromJson(value['onboarding']),
    );
  }
}

@immutable
class UserProfile {
  const UserProfile({
    required this.id,
    this.primaryEmail,
    this.displayName,
    this.avatarUrl,
  });

  final String id;
  final String? primaryEmail;
  final String? displayName;
  final String? avatarUrl;

  factory UserProfile.fromJson(dynamic value) {
    if (value is! Map || value['id'] == null) {
      throw const FormatException('Current user profile is incomplete.');
    }
    return UserProfile(
      id: value['id'].toString(),
      primaryEmail: value['primaryEmail']?.toString(),
      displayName: value['displayName']?.toString(),
      avatarUrl: value['avatarUrl']?.toString(),
    );
  }
}

@immutable
class OnboardingState {
  const OnboardingState(
      {required this.instagramConnected, required this.canCreateAutomation});

  final bool instagramConnected;
  final bool canCreateAutomation;

  factory OnboardingState.fromJson(dynamic value) {
    if (value is! Map) {
      throw const FormatException('Onboarding response is incomplete.');
    }
    return OnboardingState(
      instagramConnected: value['instagramConnected'] == true,
      canCreateAutomation: value['canCreateAutomation'] == true,
    );
  }
}

class UserApi {
  const UserApi({required this.client});

  final ApiClient client;

  Future<CurrentUser> getMe() async {
    final response = await client.get<CurrentUser>(
      '/me',
      decode: CurrentUser.fromJson,
    );
    return response.data;
  }
}

final userApiProvider = Provider<UserApi>((ref) {
  return UserApi(client: ref.watch(apiClientProvider));
});

final currentUserProvider = FutureProvider<CurrentUser>((ref) {
  return ref.watch(userApiProvider).getMe();
});
