import 'package:clerk_flutter/clerk_flutter.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'app/app.dart';
import 'core/auth/auth_token_provider.dart';
import 'core/config/app_config.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final config = AppConfig.fromEnvironment().withBaseUrlOverride();

  if (config.clerkPublishableKey.isEmpty) {
    runApp(_buildApp(requireRealAuth: true));
    return;
  }

  try {
    final authState = await ClerkAuthState.create(
      config: ClerkAuthConfig(publishableKey: config.clerkPublishableKey),
    );
    runApp(
      ProviderScope(
        overrides: [
          clerkAuthStateProvider.overrideWithValue(authState),
          runtimeAuthRequiredProvider.overrideWithValue(true),
        ],
        child: ClerkAuth(
          authState: authState,
          child: const InstaFlowApp(),
        ),
      ),
    );
  } catch (_) {
    runApp(_buildApp(requireRealAuth: true));
  }
}

Widget _buildApp({bool requireRealAuth = false}) {
  return ProviderScope(
    overrides: [
      if (requireRealAuth) runtimeAuthRequiredProvider.overrideWithValue(true),
    ],
    child: const InstaFlowApp(),
  );
}
