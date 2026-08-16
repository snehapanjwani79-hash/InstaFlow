import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'dashboard_api.dart';
import 'dashboard_models.dart';

final selectedDateRangeProvider =
    StateProvider<DashboardDateRange>((ref) => DashboardDateRange.last7Days);
final selectedAccountIdProvider = StateProvider<String?>((ref) => null);

/// AsyncProvider fetching the dashboard summary based on selected account and date range.
final dashboardSummaryProvider =
    FutureProvider.autoDispose<DashboardSummaryModel>((ref) async {
  final api = ref.watch(dashboardApiProvider);
  final accountId = ref.watch(selectedAccountIdProvider);
  final range = ref.watch(selectedDateRangeProvider);

  return api.getSummary(accountId: accountId, dateRange: range);
});
