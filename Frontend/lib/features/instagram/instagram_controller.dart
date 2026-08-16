import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../shared/models/paged_result.dart';
import '../automations/automation_controller.dart';
import '../dashboard/dashboard_controller.dart';
import 'instagram_api.dart';
import 'instagram_models.dart';

/// Provider for list of connected Instagram accounts.
final instagramAccountsProvider = AsyncNotifierProvider<
    InstagramAccountsNotifier, List<InstagramAccountModel>>(() {
  return InstagramAccountsNotifier();
});

class InstagramAccountsNotifier
    extends AsyncNotifier<List<InstagramAccountModel>> {
  @override
  Future<List<InstagramAccountModel>> build() async {
    final api = ref.watch(instagramApiProvider);
    return api.listAccounts();
  }

  /// Reconnect an account.
  Future<void> reconnect(String accountId) async {
    state = const AsyncValue.loading();
    state = await AsyncValue.guard(() async {
      final api = ref.read(instagramApiProvider);
      await api.reconnectAccount(accountId: accountId);
      // Invalidate related providers
      ref.invalidate(dashboardSummaryProvider);
      return api.listAccounts();
    });
  }

  /// Disconnect an account.
  Future<void> disconnect(String accountId) async {
    final api = ref.read(instagramApiProvider);
    await api.disconnectAccount(accountId: accountId);
    ref.invalidate(dashboardSummaryProvider);
    ref.invalidate(automationListProvider);
    ref.invalidateSelf();
  }

  /// Complete OAuth callback.
  Future<void> completeOAuth(String _) async {
    state = const AsyncValue.loading();
    state = await AsyncValue.guard(() async {
      final api = ref.read(instagramApiProvider);
      ref.invalidate(dashboardSummaryProvider);
      return api.listAccounts();
    });
  }
}

final postMediaProvider = AsyncNotifierProvider.autoDispose
    .family<PostMediaNotifier, PagedResult<PostMediaModel>, String>(
  PostMediaNotifier.new,
);

class PostMediaNotifier extends AutoDisposeFamilyAsyncNotifier<
    PagedResult<PostMediaModel>, String> {
  bool _isLoadingMore = false;

  @override
  Future<PagedResult<PostMediaModel>> build(String accountId) {
    return ref.watch(instagramApiProvider).listMedia(accountId: accountId);
  }

  Future<void> refreshMedia() async {
    state = const AsyncValue.loading();
    state = await AsyncValue.guard(
      () => ref.read(instagramApiProvider).listMedia(accountId: arg),
    );
  }

  Future<void> loadMore() async {
    final current = state.valueOrNull;
    if (_isLoadingMore || current == null || !current.hasMore) return;

    _isLoadingMore = true;
    try {
      final page = await ref.read(instagramApiProvider).listMedia(
            accountId: arg,
            cursor: current.nextCursor,
          );
      final byId = <String, PostMediaModel>{
        for (final item in current.items) item.id: item,
        for (final item in page.items) item.id: item,
      };
      state = AsyncValue.data(PagedResult(
        items: byId.values.toList(growable: false),
        nextCursor: page.nextCursor,
        hasMore: page.hasMore,
      ));
    } catch (error, stackTrace) {
      state = AsyncValue.error(error, stackTrace);
    } finally {
      _isLoadingMore = false;
    }
  }
}
