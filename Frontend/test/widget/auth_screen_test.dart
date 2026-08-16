import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:instaflow/features/auth/auth_screen.dart';

void main() {
  testWidgets('AuthScreen renders segmented tabs and switches between Sign In, Sign Up, and Recovery', (tester) async {
    await tester.pumpWidget(
      const ProviderScope(
        child: MaterialApp(
          home: AuthScreen(),
        ),
      ),
    );

    expect(find.text('Clerk Authentication'), findsOneWidget);
    expect(find.text('Sign In'), findsOneWidget);
    expect(find.text('Sign Up'), findsOneWidget);
    expect(find.text('Recovery'), findsOneWidget);
    expect(find.text('Continue with Clerk'), findsOneWidget);

    // Switch to Recovery mode
    await tester.tap(find.text('Recovery'));
    await tester.pumpAndSettle();

    expect(find.text('Recover your account\nby Clerk'), findsOneWidget);
    expect(find.text('Back to Sign In'), findsOneWidget);
  });
}
