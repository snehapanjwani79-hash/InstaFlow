import 'package:flutter/material.dart';

import '../features/bootstrap/session_resolver_screen.dart';
import '../features/auth/auth_screen.dart';
import '../features/dashboard/dashboard_screen.dart';
import '../features/instagram/accounts_screen.dart';
import '../features/instagram/post_picker_screen.dart';
import '../features/instagram/instagram_models.dart';
import '../features/automations/automation_list_screen.dart';
import '../features/automations/automation_editor_screen.dart';
import '../features/automations/automation_detail_screen.dart';
import '../features/settings/settings_screen.dart';
import '../features/executions/execution_screen.dart';
import '../shared/widgets/motion_tokens.dart';

/// Named route constants.
class AppRoutes {
  AppRoutes._();

  static const String sessionResolver = '/';
  static const String auth = '/auth';
  static const String dashboard = '/dashboard';
  static const String accounts = '/accounts';
  static const String postPicker = '/post-picker';
  static const String automationList = '/automations';
  static const String automationEditor = '/automations/editor';
  static const String automationDetail = '/automations/detail';
  static const String settings = '/settings';
  static const String executions = '/executions';
}

/// Custom PageRouteBuilder matching "Navigation continuity" spec:
/// 240-360ms, trailing-edge entry + slight fade, reversible on pop.
class MotionPageRoute<T> extends PageRouteBuilder<T> {
  MotionPageRoute({
    required WidgetBuilder builder,
    super.settings,
  }) : super(
          pageBuilder: (context, animation, secondaryAnimation) =>
              builder(context),
          transitionDuration: MotionTokens.navTransition,
          reverseTransitionDuration: MotionTokens.navTransition,
          transitionsBuilder: (context, animation, secondaryAnimation, child) {
            final isReduced = MotionTokens.isReducedMotion(context);

            if (isReduced) {
              return FadeTransition(
                opacity:
                    CurvedAnimation(parent: animation, curve: Curves.linear),
                child: child,
              );
            }

            final slideIn = Tween<Offset>(
              begin: const Offset(
                  0.12, 0.0), // Subtle trailing edge entry (<=12% width)
              end: Offset.zero,
            ).animate(CurvedAnimation(
              parent: animation,
              curve: MotionTokens.easeOutCubic,
            ));

            final fadeIn =
                Tween<double>(begin: 0.0, end: 1.0).animate(CurvedAnimation(
              parent: animation,
              curve: MotionTokens.easeOutCubic,
            ));

            return SlideTransition(
              position: slideIn,
              child: FadeTransition(
                opacity: fadeIn,
                child: child,
              ),
            );
          },
        );
}

/// App router configuration with route generation.
class AppRouter {
  AppRouter._();

  static Route<dynamic> onGenerateRoute(RouteSettings settings) {
    switch (settings.name) {
      case AppRoutes.sessionResolver:
        return MotionPageRoute(
          settings: settings,
          builder: (_) => const SessionResolverScreen(),
        );
      case AppRoutes.auth:
        return MotionPageRoute(
          settings: settings,
          builder: (_) => const AuthScreen(),
        );
      case AppRoutes.dashboard:
        return MotionPageRoute(
          settings: settings,
          builder: (_) => const DashboardScreen(),
        );
      case AppRoutes.accounts:
        return MotionPageRoute(
          settings: settings,
          builder: (_) => const AccountsScreen(),
        );
      case AppRoutes.postPicker:
        final account = settings.arguments;
        return MotionPageRoute(
          settings: settings,
          builder: (_) => account is InstagramAccountModel
              ? PostPickerScreen(account: account)
              : const AccountsScreen(),
        );
      case AppRoutes.automationList:
        return MotionPageRoute(
          settings: settings,
          builder: (_) => const AutomationListScreen(),
        );
      case AppRoutes.automationEditor:
        final args = settings.arguments;
        return MotionPageRoute(
          settings: settings,
          builder: (_) => args is AutomationEditorRouteArgs
              ? AutomationEditorScreen(
                  account: args.account,
                  selectedPost: args.selectedPost,
                )
              : const AutomationEditorScreen(),
        );
      case AppRoutes.automationDetail:
        final id = settings.arguments;
        return MotionPageRoute(
          settings: settings,
          builder: (_) => AutomationDetailScreen(automationId: id is String ? id : ''),
        );
      case AppRoutes.settings:
        return MotionPageRoute(
          settings: settings,
          builder: (_) => const SettingsScreen(),
        );
      case AppRoutes.executions:
        return MotionPageRoute(
          settings: settings,
          builder: (_) => const ExecutionScreen(),
        );
      default:
        return MotionPageRoute(
          settings: settings,
          builder: (_) => const SessionResolverScreen(),
        );
    }
  }
}
