import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:instaflow/app/app.dart';

void main() {
  testWidgets('InstaFlow Full App Integration Test across all screens', (tester) async {
    // 1. Launch App in ProviderScope
    await tester.pumpWidget(
      const ProviderScope(
        child: InstaFlowApp(),
      ),
    );

    // 2. Screen 01: Session Resolver
    expect(find.text('Preparing InstaFlow'), findsOneWidget);
    await tester.pumpAndSettle(const Duration(milliseconds: 800));

    // 3. Screen 03: Lands on Dashboard
    expect(find.text('Good morning, Maya'), findsOneWidget);
    expect(find.text('responses sent'), findsOneWidget);

    // 4. Navigate to Screen 04: Instagram Accounts
    await tester.tap(find.byIcon(Icons.people_outline_rounded));
    await tester.pumpAndSettle();
    expect(find.text('Instagram accounts'), findsOneWidget);
    expect(find.text('@studio.maya'), findsOneWidget);

    // 5. Navigate to Screen 06: Automations List
    await tester.tap(find.byIcon(Icons.bolt_outlined));
    await tester.pumpAndSettle();
    expect(find.text('Automations'), findsOneWidget);

    // 6. Open Screen 07: Automation Editor
    await tester.tap(find.text('New'));
    await tester.pumpAndSettle();
    expect(find.text('Create automation'), findsOneWidget);
    expect(find.text('Save automation'), findsOneWidget);

    // Return to list
    await tester.tap(find.byIcon(Icons.arrow_back_rounded));
    await tester.pumpAndSettle();

    // 7. Navigate to Screen 09: Settings
    await tester.tap(find.byIcon(Icons.settings_outlined));
    await tester.pumpAndSettle();
    expect(find.text('Settings'), findsOneWidget);
    expect(find.text('Reduced Motion Mode'), findsOneWidget);
  });
}
