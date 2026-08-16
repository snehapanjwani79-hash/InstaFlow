import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'router.dart';
import 'theme.dart';
import '../features/instagram/instagram_oauth.dart';

/// Root InstaFlow application widget.
class InstaFlowApp extends ConsumerStatefulWidget {
  const InstaFlowApp({super.key});

  @override
  ConsumerState<InstaFlowApp> createState() => _InstaFlowAppState();
}

class _InstaFlowAppState extends ConsumerState<InstaFlowApp> {
  @override
  void initState() {
    super.initState();
    ref.read(instagramOAuthCoordinatorProvider).start();
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'InstaFlow',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      darkTheme: AppTheme.darkTheme,
      themeMode: ThemeMode.light,
      initialRoute: AppRoutes.sessionResolver,
      onGenerateRoute: AppRouter.onGenerateRoute,
    );
  }
}
