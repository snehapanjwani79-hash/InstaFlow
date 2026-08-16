import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../shared/models/paged_result.dart';
import 'execution_api.dart';
import 'execution_models.dart';

final executionLogsProvider =
    FutureProvider.autoDispose<PagedResult<ExecutionLogModel>>((ref) {
  return ref.watch(executionApiProvider).list();
});
