import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../dashboard/dashboard_controller.dart';
import 'automation_api.dart';
import 'automation_models.dart';

final automationFilterTypeProvider =
    StateProvider<AutomationTriggerType?>((ref) => null);
final automationFilterStatusProvider =
    StateProvider<AutomationStatus?>((ref) => null);

/// Provider for list of automations with filtering support.
final automationListProvider =
    FutureProvider.autoDispose<List<AutomationModel>>((ref) async {
  final api = ref.watch(automationApiProvider);
  final type = ref.watch(automationFilterTypeProvider);
  final status = ref.watch(automationFilterStatusProvider);

  final items = await api.listAutomations(triggerType: type, status: status);
  return items
      .where((item) => item.status != AutomationStatus.archived)
      .toList(growable: false);
});

/// Provider for single automation detail.
final automationDetailProvider =
    FutureProvider.family.autoDispose<AutomationModel, String>((ref, id) async {
  final api = ref.watch(automationApiProvider);
  return api.getAutomation(id);
});

final automationAnalyticsProvider = FutureProvider.family
    .autoDispose<AutomationAnalyticsModel, String>((ref, id) async {
  final last30Days = ref.watch(automationAnalyticsRangeProvider(id));
  return ref
      .watch(automationApiProvider)
      .getAnalytics(id, last30Days: last30Days);
});

final automationAnalyticsRangeProvider =
    StateProvider.family.autoDispose<bool, String>((ref, id) => false);

final defaultReplyProvider = FutureProvider.family
    .autoDispose<DefaultReplyModel, String>((ref, accountId) async {
  return ref.watch(automationApiProvider).getDefaultReply(accountId);
});

/// Controller for automation mutations.
final automationControllerProvider = Provider<AutomationController>((ref) {
  return AutomationController(ref: ref);
});

class AutomationController {
  AutomationController({required this.ref});

  final Ref ref;

  /// Creates a new automation and invalidates list + dashboard.
  Future<AutomationModel> createAutomation({
    required String accountId,
    String? accountUsername,
    required AutomationTriggerType triggerType,
    required String replyMessage,
    String? keyword,
    String? postId,
    String? targetUrl,
    bool isActive = true,
  }) async {
    final api = ref.read(automationApiProvider);
    final created = await api.createAutomation(
      accountId: accountId,
      triggerType: triggerType,
      replyMessage: replyMessage,
      keyword: keyword,
      postId: postId,
      targetUrl: targetUrl,
      isActive: isActive,
    );

    // Invalidate caches
    ref.invalidate(automationListProvider);
    ref.invalidate(dashboardSummaryProvider);
    return created;
  }

  /// Updates an automation.
  Future<AutomationModel> updateAutomation(AutomationModel model) async {
    final api = ref.read(automationApiProvider);
    final updated = await api.updateAutomation(model);
    ref.invalidate(automationListProvider);
    ref.invalidate(dashboardSummaryProvider);
    ref.invalidate(automationDetailProvider(model.id));
    return updated;
  }

  /// Toggles status (Active <-> Paused).
  Future<AutomationModel> toggleStatus(String id, bool makeActive) async {
    final api = ref.read(automationApiProvider);
    final updated = await api.toggleStatus(id, makeActive);
    ref.invalidate(automationListProvider);
    ref.invalidate(dashboardSummaryProvider);
    ref.invalidate(automationDetailProvider(id));
    return updated;
  }

  /// Archives an automation.
  Future<void> archiveAutomation(String id) async {
    final api = ref.read(automationApiProvider);
    await api.archiveAutomation(id);
    ref.invalidate(automationListProvider);
    ref.invalidate(dashboardSummaryProvider);
    ref.invalidate(automationDetailProvider(id));
  }

  Future<DefaultReplyModel> saveDefaultReply({
    required String accountId,
    required bool enabled,
    required String replyMessage,
    String? linkUrl,
    int cooldownSeconds = 86400,
  }) async {
    final saved = await ref.read(automationApiProvider).saveDefaultReply(
          accountId: accountId,
          enabled: enabled,
          replyMessage: replyMessage,
          linkUrl: linkUrl,
          cooldownSeconds: cooldownSeconds,
        );
    ref.invalidate(dashboardSummaryProvider);
    return saved;
  }
}
