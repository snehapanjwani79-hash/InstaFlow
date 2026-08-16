import 'package:flutter/foundation.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:instaflow/core/api/api_error.dart';
import 'package:instaflow/features/dashboard/dashboard_api.dart';
import 'package:instaflow/features/dashboard/dashboard_controller.dart';
import 'package:instaflow/features/dashboard/dashboard_models.dart';

void main() {
  group('Analytics Retry Flow Test', () {
    test(
        'Simulates partial analytics network failure and subsequent retry recovery',
        () async {
      var callCount = 0;

      final container = ProviderContainer(
        overrides: [
          dashboardApiProvider.overrideWith((ref) => _FailingDashboardApi(
                onCall: () => callCount++,
              )),
        ],
      );

      // First read fails with offline error
      await expectLater(
        container.read(dashboardSummaryProvider.future),
        throwsA(
            isA<ApiError>().having((e) => e.isOffline, 'isOffline', isTrue)),
      );

      // Retry / refresh provider
      container.invalidate(dashboardSummaryProvider);

      // Second read succeeds
      final summary = await container.read(dashboardSummaryProvider.future);
      expect(summary.responsesSent, equals(684));
      expect(callCount, equals(2));
    });
  });
}

class _FailingDashboardApi implements DashboardApi {
  _FailingDashboardApi({required this.onCall});

  final VoidCallback onCall;
  int _attempts = 0;

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);

  @override
  Future<DashboardSummaryModel> getSummary({
    String? accountId,
    required DashboardDateRange dateRange,
  }) async {
    onCall();
    _attempts++;
    if (_attempts == 1) {
      throw ApiError.offline();
    }
    return const DashboardSummaryModel(
      responsesSent: 684,
      growthPercentage: '0% vs previous period',
      totalEvents: 684,
      noMatchCount: 0,
      failedCount: 0,
      totalAutomations: 1,
      activeAutomations: 1,
      pausedAutomations: 0,
      chartValues: [684],
      chartLabels: ['TODAY'],
      automationRowSummaries: [],
    );
  }
}
