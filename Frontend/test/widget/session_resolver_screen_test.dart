import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:instaflow/features/bootstrap/session_resolver_screen.dart';

void main() {
  testWidgets('SessionResolverScreen renders logo, milestones and connection card', (tester) async {
    await tester.pumpWidget(
      ProviderScope(
        child: MaterialApp(
          home: SessionResolverScreen(),
          onUnknownRoute: (settings) => MaterialPageRoute<void>(
            settings: settings,
            builder: (_) => const SizedBox.shrink(),
          ),
        ),
      ),
    );

    // Pump one frame so postFrameCallback fires and resolveSession() starts
    await tester.pump();

    // Assert initial-frame content before any milestone advances
    expect(find.text('Preparing InstaFlow'), findsOneWidget);
    expect(find.text('Restoring your session and getting things ready.'), findsOneWidget);
    expect(find.text('Session'), findsOneWidget);
    expect(find.text('Account'), findsOneWidget);
    expect(find.text('Workspace'), findsOneWidget);
    expect(find.text('Finishing Instagram connection'), findsOneWidget);

    // Drain the three 220ms Future.delayed timers in resolveSession()
    // plus the 280ms logo animation — advance past all pending timers.
    await tester.pump(const Duration(milliseconds: 300)); // milestone 1
    await tester.pump(const Duration(milliseconds: 300)); // milestone 2
    await tester.pump(const Duration(milliseconds: 300)); // milestone 3 + settle navigation
    await tester.pumpAndSettle();
  });
}
