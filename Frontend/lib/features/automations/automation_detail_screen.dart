import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../app/router.dart';
import '../../core/api/api_error.dart';
import '../../core/widgets/async_view.dart';
import '../../shared/widgets/metric_chart.dart';
import '../../shared/widgets/status_badge.dart';
import '../../shared/widgets/tactile_button.dart';
import '../../shared/widgets/tactile_card.dart';
import 'automation_controller.dart';
import 'automation_editor_screen.dart';
import 'automation_models.dart';

class AutomationDetailScreen extends ConsumerWidget {
  const AutomationDetailScreen({super.key, this.automationId = ''});
  final String automationId;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    if (automationId.isEmpty) {
      return const Scaffold(
          body:
              Center(child: Text('Select an automation to view its details.')));
    }
    final detail = ref.watch(automationDetailProvider(automationId));
    return Scaffold(
      appBar: AppBar(title: const Text('Automation details')),
      body: SafeArea(
          child: AsyncView<AutomationModel>(
        value: detail,
        onRetry: () => ref.refresh(automationDetailProvider(automationId)),
        data: (item) => _DetailBody(item: item),
      )),
    );
  }
}

class _DetailBody extends ConsumerStatefulWidget {
  const _DetailBody({required this.item});
  final AutomationModel item;

  @override
  ConsumerState<_DetailBody> createState() => _DetailBodyState();
}

class _DetailBodyState extends ConsumerState<_DetailBody> {
  @override
  Widget build(BuildContext context) {
    final item = widget.item;
    final analytics = ref.watch(automationAnalyticsProvider(item.id));
    final last30Days = ref.watch(automationAnalyticsRangeProvider(item.id));
    return ListView(padding: const EdgeInsets.all(20), children: [
      Row(children: [
        Expanded(
            child: Text(item.typeDisplayName,
                style: Theme.of(context)
                    .textTheme
                    .headlineSmall
                    ?.copyWith(fontWeight: FontWeight.bold))),
        StatusBadge(
            status: item.isActive ? BadgeStatus.active : BadgeStatus.paused)
      ]),
      const SizedBox(height: 8),
      Text(
          item.appliesToAllPosts ? 'All eligible posts' : 'Post ${item.postId}',
          style: Theme.of(context).textTheme.bodyMedium),
      if (item.keyword != null)
        Text('Keyword: ${item.keyword}',
            style: Theme.of(context).textTheme.bodyMedium),
      const SizedBox(height: 16),
      Row(children: [
        _RangeButton(
            label: '7 days',
            selected: !last30Days,
            onTap: () => ref
                .read(automationAnalyticsRangeProvider(item.id).notifier)
                .state = false),
        const SizedBox(width: 8),
        _RangeButton(
            label: '30 days',
            selected: last30Days,
            onTap: () => ref
                .read(automationAnalyticsRangeProvider(item.id).notifier)
                .state = true),
      ]),
      const SizedBox(height: 12),
      AsyncView<AutomationAnalyticsModel>(
        value: analytics,
        onRetry: () => ref.refresh(automationAnalyticsProvider(item.id)),
        data: (stats) => Column(children: [
          Row(children: [
            Expanded(
                child:
                    _Metric(label: 'Sent', value: stats.sentCount.toString())),
            const SizedBox(width: 8),
            Expanded(
                child: _Metric(
                    label: 'Failed', value: stats.failedCount.toString())),
            const SizedBox(width: 8),
            Expanded(
                child: _Metric(
                    label: 'No match', value: stats.noMatchCount.toString())),
          ]),
          if (stats.chartValues.isNotEmpty) ...[
            const SizedBox(height: 16),
            TactileCard(
                padding: const EdgeInsets.all(16),
                child: MetricChart(
                    values: stats.chartValues,
                    labels: stats.chartLabels,
                    height: 110)),
          ],
        ]),
      ),
      const SizedBox(height: 16),
      TactileCard(
          padding: const EdgeInsets.all(16),
          child:
              Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('Configuration',
                style: Theme.of(context)
                    .textTheme
                    .titleMedium
                    ?.copyWith(fontWeight: FontWeight.bold)),
            const SizedBox(height: 10),
            Text(item.replyMessage),
            if (item.targetUrl != null) ...[
              const SizedBox(height: 8),
              Text(item.targetUrl!)
            ],
          ])),
      const SizedBox(height: 16),
      TactileButton(
          outlined: true,
          onPressed: () =>
              Navigator.of(context).pushNamed(AppRoutes.executions),
          child: const Text('View execution logs')),
      const SizedBox(height: 12),
      Row(children: [
        Expanded(
            child: TactileButton(
                outlined: true,
                onPressed: () => _toggle(context, ref),
                child: Text(item.isActive ? 'Pause' : 'Resume'))),
        const SizedBox(width: 8),
        Expanded(
            child: TactileButton(
                onPressed: () => Navigator.of(context).push(MaterialPageRoute(
                    builder: (_) =>
                        AutomationEditorScreen(existingAutomation: item))),
                child: const Text('Edit'))),
        const SizedBox(width: 8),
        IconButton(
            onPressed: () => _archive(context, ref),
            icon: const Icon(Icons.delete_outline, color: Colors.red)),
      ]),
    ]);
  }

  Future<void> _toggle(BuildContext context, WidgetRef ref) async {
    final item = widget.item;
    try {
      await ref
          .read(automationControllerProvider)
          .toggleStatus(item.id, !item.isActive);
    } on ApiError catch (error) {
      if (context.mounted)
        ScaffoldMessenger.of(context)
            .showSnackBar(SnackBar(content: Text(error.message)));
    }
  }

  Future<void> _archive(BuildContext context, WidgetRef ref) async {
    final item = widget.item;
    try {
      await ref.read(automationControllerProvider).archiveAutomation(item.id);
      if (context.mounted) Navigator.of(context).pop();
    } on ApiError catch (error) {
      if (context.mounted)
        ScaffoldMessenger.of(context)
            .showSnackBar(SnackBar(content: Text(error.message)));
    }
  }
}

class _RangeButton extends StatelessWidget {
  const _RangeButton(
      {required this.label, required this.selected, required this.onTap});
  final String label;
  final bool selected;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) => TactileCard(
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
        backgroundColor:
            selected ? Theme.of(context).colorScheme.primaryContainer : null,
        onTap: onTap,
        child: Text(label,
            style: TextStyle(
                fontWeight: selected ? FontWeight.w700 : FontWeight.normal)),
      );
}

class _Metric extends StatelessWidget {
  const _Metric({required this.label, required this.value});
  final String label;
  final String value;

  @override
  Widget build(BuildContext context) => TactileCard(
      padding: const EdgeInsets.all(12),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(label, style: Theme.of(context).textTheme.bodySmall),
        const SizedBox(height: 4),
        Text(value,
            style: Theme.of(context)
                .textTheme
                .titleLarge
                ?.copyWith(fontWeight: FontWeight.bold))
      ]));
}
