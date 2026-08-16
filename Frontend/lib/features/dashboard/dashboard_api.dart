import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../core/api/api_client.dart';
import '../../core/api/api_error.dart';
import 'dashboard_models.dart';

final dashboardApiProvider = Provider<DashboardApi>(
    (ref) => DashboardApi(client: ref.watch(apiClientProvider)));

class DashboardApi {
  DashboardApi({required this.client});
  final ApiClient client;

  Future<DashboardSummaryModel> getSummary(
      {String? accountId, required DashboardDateRange dateRange}) async {
    final response =
        await client.get<DashboardSummaryModel>('/analytics/summary', query: {
      if (accountId != null) 'accountId': accountId,
      'range': dateRange == DashboardDateRange.last30Days
          ? 'last30Days'
          : 'last7Days',
    }, decode: (data) {
      if (data is! Map)
        throw const ApiError(
            code: ApiErrorCode.invalidResponse,
            message: 'The server returned invalid dashboard data.');
      return DashboardSummaryModel.fromApi(Map<String, dynamic>.from(data));
    });
    return response.data;
  }
}
