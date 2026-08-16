import 'dart:async';

import 'package:app_links/app_links.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:url_launcher/url_launcher.dart';

import '../../core/api/api_error.dart';
import '../user/user_api.dart';
import 'instagram_api.dart';
import 'instagram_controller.dart';

const instagramOAuthReturnRoute = 'instaflow://oauth/instagram';

final instagramOAuthSuccessProvider = StateProvider<bool>((ref) => false);
final instagramOAuthFailureProvider = StateProvider<String?>((ref) => null);

final instagramOAuthCoordinatorProvider =
    Provider<InstagramOAuthCoordinator>((ref) {
  final coordinator = InstagramOAuthCoordinator(ref);
  ref.onDispose(coordinator.dispose);
  return coordinator;
});

/// Owns the browser launch and the small app-link boundary for Instagram OAuth.
class InstagramOAuthCoordinator {
  InstagramOAuthCoordinator(this.ref);

  final Ref ref;
  final AppLinks _appLinks = AppLinks();
  StreamSubscription<Uri>? _subscription;
  bool _started = false;

  Future<void> start() async {
    if (_started) return;
    _started = true;
    _subscription = _appLinks.uriLinkStream.listen(_handleUri);
    try {
      final initialUri = await _appLinks.getInitialLink();
      if (initialUri != null) _handleUri(initialUri);
    } catch (_) {
      // A missing initial link is normal for a regular app launch.
    }
  }

  Future<void> openAuthorization() async {
    final authorizationUrl = await ref.read(instagramApiProvider).startConnect(
          returnRoute: instagramOAuthReturnRoute,
        );
    final launched = await launchUrl(
      Uri.parse(authorizationUrl),
      mode: LaunchMode.externalApplication,
    );
    if (!launched) {
      throw const ApiError(
        code: ApiErrorCode.unknown,
        message: 'Unable to open Instagram authorization.',
      );
    }
  }

  Future<void> openReconnect(String accountId) async {
    final authorizationUrl =
        await ref.read(instagramApiProvider).reconnectAccount(
              accountId: accountId,
              returnRoute: instagramOAuthReturnRoute,
            );
    final launched = await launchUrl(
      Uri.parse(authorizationUrl),
      mode: LaunchMode.externalApplication,
    );
    if (!launched) {
      throw const ApiError(
        code: ApiErrorCode.unknown,
        message: 'Unable to open Instagram reconnection.',
      );
    }
  }

  void _handleUri(Uri uri) {
    if (uri.scheme != 'instaflow' ||
        uri.host != 'oauth' ||
        uri.path != '/instagram') {
      return;
    }

    if (uri.queryParameters['status'] == 'success') {
      ref.read(instagramOAuthFailureProvider.notifier).state = null;
      ref.read(instagramOAuthSuccessProvider.notifier).state = true;
      ref.invalidate(instagramAccountsProvider);
      ref.invalidate(currentUserProvider);
    } else if (uri.queryParameters['status'] == 'failure') {
      ref.read(instagramOAuthSuccessProvider.notifier).state = false;
      ref.read(instagramOAuthFailureProvider.notifier).state =
          uri.queryParameters['code'] ?? 'OAUTH_CALLBACK_FAILED';
    }
  }

  void dispose() {
    _subscription?.cancel();
  }
}
