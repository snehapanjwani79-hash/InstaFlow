import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../core/api/api_client.dart';
import '../../core/api/api_error.dart';
import '../../shared/models/paged_result.dart';
import 'execution_models.dart';

final executionApiProvider = Provider<ExecutionApi>(
    (ref) => ExecutionApi(client: ref.watch(apiClientProvider)));

class ExecutionApi {
  ExecutionApi({required this.client});
  final ApiClient client;

  Future<PagedResult<ExecutionLogModel>> list(
      {String? ruleId, String? cursor, int limit = 25}) async {
    final response =
        await client.get<PagedResult<ExecutionLogModel>>('/executions', query: {
      if (ruleId != null) 'ruleId': ruleId,
      if (cursor != null) 'cursor': cursor,
      'limit': limit,
    }, decode: (data) {
      if (data is! List)
        throw const ApiError(
            code: ApiErrorCode.invalidResponse,
            message: 'The server returned invalid execution logs.');
      return PagedResult(
          items: data
              .whereType<Map>()
              .map((row) =>
                  ExecutionLogModel.fromApi(Map<String, dynamic>.from(row)))
              .toList(growable: false));
    });
    final nextCursor = response.meta['nextCursor']?.toString();
    return PagedResult(
        items: response.data.items,
        nextCursor: nextCursor,
        hasMore: nextCursor != null && nextCursor.isNotEmpty);
  }
}
