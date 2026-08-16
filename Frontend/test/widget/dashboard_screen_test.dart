import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:http/testing.dart';
import 'package:instaflow/core/api/api_client.dart';
import 'package:instaflow/core/config/app_config.dart';
import 'package:instaflow/features/dashboard/dashboard_api.dart';
import 'package:instaflow/features/dashboard/dashboard_models.dart';
import 'package:instaflow/features/dashboard/dashboard_screen.dart';
import 'package:instaflow/features/user/user_api.dart';

void main() {
  testWidgets(
      'DashboardScreen renders headline metrics, charts, and staggered automation rows',
      (tester) async {
    await tester.pumpWidget(
      ProviderScope(
        overrides: [
          dashboardApiProvider.overrideWithValue(_FakeDashboardApi()),
          currentUserProvider.overrideWith((ref) async => const CurrentUser(
                user: UserProfile(
                  id: 'local-user-1',
                  primaryEmail: 'sneha@example.com',
                  displayName: 'Sneha',
                ),
                onboarding: OnboardingState(
                  instagramConnected: false,
                  canCreateAutomation: false,
                ),
              )),
        ],
        child: MaterialApp(
          home: DashboardScreen(),
        ),
      ),
    );

    await tester.pumpAndSettle();

    expect(find.text('Good morning, Sneha'), findsOneWidget);
    expect(find.text('responses sent'), findsOneWidget);
    expect(find.text('Events'), findsOneWidget);
    expect(find.text('No match'), findsOneWidget);
    expect(find.text('Failed'), findsOneWidget);
    expect(find.text('Comment Keyword'), findsOneWidget);
    expect(find.text('DM Keyword'), findsOneWidget);
    expect(find.text('All Comments'), findsOneWidget);
    expect(find.text('Default Reply'), findsOneWidget);
  });

  testWidgets('Dashboard does not flash a mock identity while /me is loading',
      (tester) async {
    final pendingUser = Completer<CurrentUser>();
    await tester.pumpWidget(
      ProviderScope(
        overrides: [
          currentUserProvider.overrideWith((ref) => pendingUser.future),
        ],
        child: const MaterialApp(home: DashboardScreen()),
      ),
    );

    await tester.pump();

    expect(find.text('Good morning'), findsOneWidget);
    expect(find.textContaining('Maya'), findsNothing);

    pendingUser.complete(const CurrentUser(
      user: UserProfile(id: 'local-user-2', displayName: 'Sneha'),
      onboarding: OnboardingState(
        instagramConnected: false,
        canCreateAutomation: false,
      ),
    ));
    await tester.pumpAndSettle();
  });
}

class _FakeDashboardApi extends DashboardApi {
  _FakeDashboardApi()
      : super(
            client: ApiClient(
                config: const AppConfig(
                    apiBaseUrl: 'https://example.test',
                    clerkPublishableKey: '',
                    environment: 'test'),
                httpClient:
                    MockClient((_) async => throw UnimplementedError())));

  @override
  Future<DashboardSummaryModel> getSummary(
          {String? accountId, required DashboardDateRange dateRange}) async =>
      const DashboardSummaryModel(
        responsesSent: 12,
        growthPercentage: '0% vs previous period',
        totalEvents: 20,
        noMatchCount: 3,
        failedCount: 1,
        totalAutomations: 4,
        activeAutomations: 3,
        pausedAutomations: 1,
        chartValues: [1, 2, 3],
        chartLabels: ['MON', 'TUE', 'WED'],
        automationRowSummaries: [
          DashboardAutomationRow(
              id: 'rule-comment',
              type: 'Comment Keyword',
              statusText: 'active automation',
              metricsText: '3 sent',
              iconName: 'comment',
              isActive: true),
          DashboardAutomationRow(
              id: 'rule-dm',
              type: 'DM Keyword',
              statusText: 'active automation',
              metricsText: '3 sent',
              iconName: 'dm',
              isActive: true),
          DashboardAutomationRow(
              id: 'rule-all',
              type: 'All Comments',
              statusText: 'paused automation',
              metricsText: '0 sent',
              iconName: 'all_comments',
              isActive: false),
          DashboardAutomationRow(
              id: 'default-reply-1',
              type: 'Default Reply',
              statusText: 'Enabled',
              metricsText: '6 sent',
              iconName: 'reply',
              isActive: true),
        ],
      );
}
