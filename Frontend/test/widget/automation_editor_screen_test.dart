import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:instaflow/features/automations/automation_editor_screen.dart';

void main() {
  testWidgets('AutomationEditorScreen renders discriminated 4-type selector and read-only cooldown on Default Reply', (tester) async {
    await tester.pumpWidget(
      const ProviderScope(
        child: MaterialApp(
          home: AutomationEditorScreen(),
        ),
      ),
    );

    expect(find.text('Create automation'), findsOneWidget);
    expect(find.text('Comment\nKeyword'), findsOneWidget);
    expect(find.text('DM\nKeyword'), findsOneWidget);
    expect(find.text('All\nComments'), findsOneWidget);
    expect(find.text('Default\nReply'), findsOneWidget);

    // Initial state (Comment Keyword) has Keyword field and Instagram post field
    expect(find.text('Keyword'), findsOneWidget);
    expect(find.text('Instagram post'), findsOneWidget);

    // Switch to Default Reply
    await tester.tap(find.text('Default\nReply'));
    await tester.pumpAndSettle();

    // Read-only cooldown banner should be visible and post/keyword hidden
    expect(find.text('24-Hour Cooldown Window (Read-Only)'), findsOneWidget);
    expect(find.text('Keyword'), findsNothing);
    expect(find.text('Instagram post'), findsNothing);
  });
}
