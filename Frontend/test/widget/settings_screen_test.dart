import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:instaflow/features/settings/settings_screen.dart';
import 'package:instaflow/features/user/user_api.dart';

void main() {
  testWidgets(
      'SettingsScreen renders profile card, edit fields, reduced motion toggle, and sign out',
      (tester) async {
    await tester.pumpWidget(
      ProviderScope(
        overrides: [
          currentUserProvider.overrideWith((ref) async => const CurrentUser(
                user: UserProfile(
                  id: 'local-user-1',
                  primaryEmail: 'sneha@example.com',
                  displayName: 'Sneha Panjwani',
                ),
                onboarding: OnboardingState(
                  instagramConnected: false,
                  canCreateAutomation: false,
                ),
              )),
        ],
        child: MaterialApp(
          home: SettingsScreen(),
        ),
      ),
    );
    await tester.pumpAndSettle();

    expect(
      find
          .descendant(
              of: find.byType(Scaffold), matching: find.text('Settings'))
          .first,
      findsOneWidget,
    );
    expect(find.text('Sneha Panjwani'), findsWidgets);
    expect(find.text('sneha@example.com'), findsOneWidget);
    expect(find.text('Identity managed by Clerk'), findsOneWidget);
    expect(find.text('Reduced Motion Mode'), findsOneWidget);
    expect(find.text('Privacy'), findsOneWidget);
    expect(find.text('Support'), findsOneWidget);
    expect(find.text('Sign out'), findsOneWidget);
  });
}
