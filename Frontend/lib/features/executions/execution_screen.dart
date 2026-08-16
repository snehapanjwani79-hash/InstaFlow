import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../core/widgets/async_view.dart';
import '../../shared/models/paged_result.dart';
import '../../shared/widgets/skeleton_loader.dart';
import 'execution_controller.dart';
import 'execution_models.dart';

class ExecutionScreen extends ConsumerWidget {
  const ExecutionScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final logs = ref.watch(executionLogsProvider);
    return Scaffold(
      appBar: AppBar(title: const Text('Execution logs')),
      body: RefreshIndicator(
        onRefresh: () async => ref.refresh(executionLogsProvider),
        child: AsyncView<PagedResult<ExecutionLogModel>>(
          value: logs,
          onRetry: () => ref.refresh(executionLogsProvider),
          loading: () => const Padding(
              padding: EdgeInsets.all(20),
              child: SkeletonLoader(height: 90, borderRadius: 16)),
          data: (page) {
            if (page.items.isEmpty)
              return ListView(children: const [
                SizedBox(height: 180),
                Center(child: Text('No executions yet.'))
              ]);
            return ListView.separated(
              physics: const AlwaysScrollableScrollPhysics(),
              padding: const EdgeInsets.all(20),
              itemCount: page.items.length,
              separatorBuilder: (_, __) => const SizedBox(height: 10),
              itemBuilder: (context, index) =>
                  _ExecutionTile(log: page.items[index]),
            );
          },
        ),
      ),
    );
  }
}

class _ExecutionTile extends StatelessWidget {
  const _ExecutionTile({required this.log});
  final ExecutionLogModel log;

  @override
  Widget build(BuildContext context) {
    final failed = log.status == 'FAILED';
    return Card(
        child: ListTile(
      leading: Icon(failed ? Icons.error_outline : Icons.bolt_outlined,
          color: failed ? Colors.red : Theme.of(context).colorScheme.primary),
      title: Text(log.displayStatus),
      subtitle: Text([
        if (log.automationTriggerType != null) log.automationTriggerType!,
        if (log.mediaId != null) 'post ${log.mediaId}',
        if (log.errorMessage != null) log.errorMessage!,
      ].join(' • ')),
      trailing: Text(_time(log.startedAt),
          style: Theme.of(context).textTheme.bodySmall),
    ));
  }

  String _time(DateTime value) => '${value.toLocal()}'.split('.').first;
}
