import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:http/testing.dart';
import 'package:instaflow/core/api/api_client.dart';
import 'package:instaflow/core/config/app_config.dart';
import 'package:instaflow/features/automations/automation_api.dart';
import 'package:instaflow/features/automations/automation_controller.dart';
import 'package:instaflow/features/automations/automation_models.dart';
import 'package:instaflow/features/dashboard/dashboard_controller.dart';
import 'package:instaflow/features/dashboard/dashboard_models.dart';

void main() {
  test('creating and toggling an automation refreshes controller-backed state',
      () async {
    final api = _ControllerAutomationApi();
    final container = ProviderContainer(
        overrides: [automationApiProvider.overrideWithValue(api)]);
    addTearDown(container.dispose);
    final controller = container.read(automationControllerProvider);
    final created = await controller.createAutomation(
        accountId: 'account-1',
        triggerType: AutomationTriggerType.dmKeyword,
        keyword: 'demo',
        replyMessage: 'Thanks for asking about our demo!');
    expect(created.keyword, 'demo');
    expect((await container.read(automationListProvider.future)).single.keyword,
        'demo');
    final paused = await controller.toggleStatus(created.id, false);
    expect(paused.isPaused, isTrue);
  });

  test('dashboard date range state switches between supported ranges', () {
    final container = ProviderContainer();
    addTearDown(container.dispose);
    expect(container.read(selectedDateRangeProvider),
        DashboardDateRange.last7Days);
    container.read(selectedDateRangeProvider.notifier).state =
        DashboardDateRange.last30Days;
    expect(container.read(selectedDateRangeProvider),
        DashboardDateRange.last30Days);
  });
}

class _ControllerAutomationApi extends AutomationApi {
  _ControllerAutomationApi()
      : super(
            client: ApiClient(
                config: const AppConfig(
                    apiBaseUrl: 'https://example.test',
                    clerkPublishableKey: '',
                    environment: 'test'),
                httpClient:
                    MockClient((_) async => throw UnimplementedError())));

  AutomationModel? item;

  @override
  Future<List<AutomationModel>> listAutomations(
          {String? accountId,
          AutomationStatus? status,
          AutomationTriggerType? triggerType}) async =>
      item == null ? const [] : [item!];

  @override
  Future<AutomationModel> createAutomation(
      {required String accountId,
      required AutomationTriggerType triggerType,
      required String replyMessage,
      String? keyword,
      String? postId,
      String? targetUrl,
      bool isActive = true}) async {
    item = AutomationModel(
        id: 'rule-1',
        accountId: accountId,
        accountUsername: 'connected-account',
        triggerType: triggerType,
        status: isActive ? AutomationStatus.active : AutomationStatus.paused,
        replyMessage: replyMessage,
        keyword: keyword,
        postId: postId,
        createdAt: DateTime(2026),
        updatedAt: DateTime(2026));
    return item!;
  }

  @override
  Future<AutomationModel> toggleStatus(String id, bool makeActive) async {
    item = item!.copyWith(
        status: makeActive ? AutomationStatus.active : AutomationStatus.paused);
    return item!;
  }

  @override
  Future<AutomationModel> getAutomation(String id) async => item!;

  @override
  Future<AutomationAnalyticsModel> getAnalytics(String id,
          {bool last30Days = false}) async =>
      const AutomationAnalyticsModel(
        sentCount: 0,
        failedCount: 0,
        noMatchCount: 0,
        cooldownCount: 0,
        totalEvents: 0,
        chartValues: [],
        chartLabels: [],
      );
}
