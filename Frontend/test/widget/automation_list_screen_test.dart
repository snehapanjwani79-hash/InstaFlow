import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:http/testing.dart';
import 'package:instaflow/core/api/api_client.dart';
import 'package:instaflow/core/config/app_config.dart';
import 'package:instaflow/features/automations/automation_api.dart';
import 'package:instaflow/features/automations/automation_models.dart';
import 'package:instaflow/features/automations/automation_list_screen.dart';

void main() {
  testWidgets(
      'AutomationListScreen renders configured rules, filter chips, and new button',
      (tester) async {
    await tester.pumpWidget(
      ProviderScope(
        overrides: [
          automationApiProvider.overrideWithValue(_FakeAutomationApi())
        ],
        child: MaterialApp(
          home: AutomationListScreen(),
        ),
      ),
    );

    await tester.pumpAndSettle();

    expect(
      find.descendant(
        of: find.byType(RefreshIndicator),
        matching: find.text('Automations'),
      ),
      findsOneWidget,
    );
    expect(find.text('All types'), findsOneWidget);
    expect(find.text('Active').first, findsOneWidget);
    expect(find.text('New'), findsOneWidget);
    expect(find.text('Comment Keyword'), findsOneWidget);
    expect(find.text('DM Keyword'), findsOneWidget);
  });
}

class _FakeAutomationApi extends AutomationApi {
  _FakeAutomationApi()
      : super(
            client: ApiClient(
                config: const AppConfig(
                    apiBaseUrl: 'https://example.test',
                    clerkPublishableKey: '',
                    environment: 'test'),
                httpClient:
                    MockClient((_) async => throw UnimplementedError())));

  @override
  Future<List<AutomationModel>> listAutomations(
          {String? accountId,
          AutomationStatus? status,
          AutomationTriggerType? triggerType}) async =>
      [
        AutomationModel(
            id: 'rule-comment',
            accountId: 'account-1',
            accountUsername: 'connected',
            triggerType: AutomationTriggerType.commentKeyword,
            status: AutomationStatus.active,
            replyMessage: 'Reply',
            keyword: 'guide',
            postId: null,
            createdAt: DateTime(2026),
            updatedAt: DateTime(2026)),
        AutomationModel(
            id: 'rule-dm',
            accountId: 'account-1',
            accountUsername: 'connected',
            triggerType: AutomationTriggerType.dmKeyword,
            status: AutomationStatus.active,
            replyMessage: 'Reply',
            keyword: 'hello',
            createdAt: DateTime(2026),
            updatedAt: DateTime(2026)),
      ];
}
