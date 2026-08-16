import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../core/auth/clerk_session_provider.dart';
import '../../core/auth/auth_token_provider.dart';
import '../../core/api/api_error.dart';
import '../../core/health/health_api.dart';
import '../instagram/instagram_controller.dart';
import '../user/user_api.dart';

enum BootstrapMilestone {
  session,
  account,
  workspace,
}

enum BootstrapStatus {
  idle,
  checkingSession,
  checkingAccount,
  checkingWorkspace,
  ready,
  unauthenticated,
  noAccount,
  error,
}

@immutable
class BootstrapState {
  const BootstrapState({
    this.status = BootstrapStatus.idle,
    this.activeMilestone = BootstrapMilestone.session,
    this.progress = 0.0,
    this.errorMessage,
    this.deepLinkPath,
  });

  final BootstrapStatus status;
  final BootstrapMilestone activeMilestone;
  final double progress;
  final String? errorMessage;
  final String? deepLinkPath;

  bool get isCompleted =>
      status == BootstrapStatus.ready ||
      status == BootstrapStatus.noAccount ||
      status == BootstrapStatus.unauthenticated;
  bool get hasError => status == BootstrapStatus.error;

  BootstrapState copyWith({
    BootstrapStatus? status,
    BootstrapMilestone? activeMilestone,
    double? progress,
    String? errorMessage,
    String? deepLinkPath,
    bool clearError = false,
  }) {
    return BootstrapState(
      status: status ?? this.status,
      activeMilestone: activeMilestone ?? this.activeMilestone,
      progress: progress ?? this.progress,
      errorMessage: clearError ? null : (errorMessage ?? this.errorMessage),
      deepLinkPath: deepLinkPath ?? this.deepLinkPath,
    );
  }
}

class BootstrapNotifier extends StateNotifier<BootstrapState> {
  BootstrapNotifier(this.ref) : super(const BootstrapState());

  final Ref ref;
  bool _deepLinkConsumed = false;

  /// Starts the 3-phase bootstrap process matching the motion spec milestones (220ms per milestone).
  Future<void> resolveSession({String? incomingDeepLink}) async {
    state = state.copyWith(
      status: BootstrapStatus.checkingSession,
      activeMilestone: BootstrapMilestone.session,
      progress: 0.25,
      clearError: true,
      deepLinkPath: incomingDeepLink,
    );

    try {
      // Step 1: Session milestone (220ms)
      await Future.delayed(const Duration(milliseconds: 220));

      if (ref.read(runtimeAuthRequiredProvider)) {
        final health = await ref.read(healthApiProvider).check();
        if (kDebugMode) {
          debugPrint(
            'InstaFlow health: status=${health.status}, '
            'database=${health.databaseStatus}, queue=${health.queueStatus}',
          );
        }
      }

      final session = ref.read(clerkSessionProvider);

      if (!session.isAuthenticated || session.isExpired) {
        state = state.copyWith(
          status: BootstrapStatus.unauthenticated,
          progress: 1.0,
        );
        return;
      }

      // Step 2: Account milestone (220ms)
      state = state.copyWith(
        status: BootstrapStatus.checkingAccount,
        activeMilestone: BootstrapMilestone.account,
        progress: 0.65,
      );
      await Future.delayed(const Duration(milliseconds: 220));

      final hasInstagramAccount = ref.read(runtimeAuthRequiredProvider)
          ? (await ref.read(currentUserProvider.future))
              .onboarding
              .instagramConnected
          : (await ref.read(instagramAccountsProvider.future)).isNotEmpty;
      if (!hasInstagramAccount) {
        state = state.copyWith(
          status: BootstrapStatus.noAccount,
          activeMilestone: BootstrapMilestone.workspace,
          progress: 1.0,
        );
        return;
      }

      // Step 3: Workspace milestone (220ms)
      state = state.copyWith(
        status: BootstrapStatus.checkingWorkspace,
        activeMilestone: BootstrapMilestone.workspace,
        progress: 1.0,
      );
      await Future.delayed(const Duration(milliseconds: 220));

      state = state.copyWith(status: BootstrapStatus.ready);
    } catch (e) {
      if (e is ApiError && e.isUnauthorized) {
        ref.invalidate(currentUserProvider);
        ref.read(clerkSessionProvider.notifier).expireSession();
        state = state.copyWith(
          status: BootstrapStatus.unauthenticated,
          progress: 1.0,
          clearError: true,
        );
        return;
      }
      state = state.copyWith(
        status: BootstrapStatus.error,
        errorMessage: e is ApiError
            ? e.message
            : 'Unable to verify connection. Please check your network.',
      );
    }
  }

  /// Consumes deep link once so it is never re-triggered on rebuild.
  String? consumeDeepLink() {
    if (_deepLinkConsumed) return null;
    _deepLinkConsumed = true;
    final path = state.deepLinkPath;
    state = state.copyWith(deepLinkPath: null);
    return path;
  }
}

final bootstrapProvider =
    StateNotifierProvider<BootstrapNotifier, BootstrapState>((ref) {
  return BootstrapNotifier(ref);
});
