import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:http/testing.dart';
import 'package:instaflow/core/api/api_client.dart';
import 'package:instaflow/core/config/app_config.dart';
import 'package:instaflow/features/automations/automation_api.dart';
import 'package:instaflow/features/automations/automation_models.dart';
import 'package:instaflow/features/automations/automation_detail_screen.dart';

void main() {
  testWidgets(
      'AutomationDetailScreen renders metrics, range filters, configuration, and activity feed',
      (tester) async {
    await tester.pumpWidget(
      ProviderScope(
        overrides: [
          automationApiProvider.overrideWithValue(_FakeAutomationApi())
        ],
        child: MaterialApp(
          home: AutomationDetailScreen(automationId: 'rule-01-guide'),
        ),
      ),
    );

    await tester.pumpAndSettle();

    expect(find.text('Comment Keyword'), findsWidgets);
    expect(find.text('7 days'), findsOneWidget);
    expect(find.text('30 days'), findsOneWidget);
    expect(find.text('Sent'), findsOneWidget);
    expect(find.text('Configuration'), findsOneWidget);
    expect(find.text('View execution logs'), findsOneWidget);
    await tester.drag(find.byType(ListView), const Offset(0, -500));
    await tester.pumpAndSettle();
    expect(find.text('Pause'), findsOneWidget);
    expect(find.text('Edit'), findsOneWidget);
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

  final _item = AutomationModel(
    id: 'rule-01-guide',
    accountId: 'account-1',
    accountUsername: 'connected-account',
    triggerType: AutomationTriggerType.commentKeyword,
    status: AutomationStatus.active,
    replyMessage: 'Here is the guide.',
    keyword: 'guide',
    postId: null,
    createdAt: DateTime(2026),
    updatedAt: DateTime(2026),
  );

  @override
  Future<AutomationModel> getAutomation(String id) async => _item;

  @override
  Future<AutomationAnalyticsModel> getAnalytics(String id,
          {bool last30Days = false}) async =>
      const AutomationAnalyticsModel(
        sentCount: 4,
        failedCount: 1,
        noMatchCount: 2,
        cooldownCount: 0,
        totalEvents: 7,
        chartValues: [1, 2, 3],
        chartLabels: ['MON', 'TUE', 'WED'],
      );
}
