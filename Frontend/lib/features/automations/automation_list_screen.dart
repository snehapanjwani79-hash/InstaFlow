import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../app/router.dart';
import '../../core/widgets/async_view.dart';
import '../../shared/widgets/app_logo.dart';
import '../../shared/widgets/bottom_nav_shell.dart';
import '../../shared/widgets/motion_tokens.dart';
import '../../shared/widgets/skeleton_loader.dart';
import '../../shared/widgets/status_badge.dart';
import '../../shared/widgets/tactile_button.dart';
import '../../shared/widgets/tactile_card.dart';
import 'automation_controller.dart';
import 'automation_models.dart';
import '../instagram/instagram_controller.dart';
import '../instagram/instagram_models.dart';
import '../../core/api/api_error.dart';
import 'automation_editor_screen.dart';

class AutomationListScreen extends ConsumerStatefulWidget {
  const AutomationListScreen({super.key});

  @override
  ConsumerState<AutomationListScreen> createState() =>
      _AutomationListScreenState();
}

class _AutomationListScreenState extends ConsumerState<AutomationListScreen> {
  bool _onlyActive = false;

  void _onNavTap(int index) {
    if (index == 2) return;
    if (index == 0) {
      Navigator.of(context).pushReplacementNamed(AppRoutes.dashboard);
    } else if (index == 1) {
      Navigator.of(context).pushReplacementNamed(AppRoutes.accounts);
    } else if (index == 3) {
      Navigator.of(context).pushReplacementNamed(AppRoutes.settings);
    }
  }

  Future<void> _toggleAutomationStatus(AutomationModel item) async {
    final nextActive = !item.isActive;
    try {
      await ref
          .read(automationControllerProvider)
          .toggleStatus(item.id, nextActive);
    } on ApiError catch (error) {
      if (mounted)
        ScaffoldMessenger.of(context)
            .showSnackBar(SnackBar(content: Text(error.message)));
    }
  }

  @override
  Widget build(BuildContext context) {
    final automationsAsync = ref.watch(automationListProvider);
    final accountsAsync = ref.watch(instagramAccountsProvider);
    final theme = Theme.of(context);
    final isReduced = MotionTokens.isReducedMotion(context, ref);

    return Scaffold(
      appBar: AppBar(
        title: Row(
          children: [
            const AppLogo(height: 28),
            const SizedBox(width: 10),
            Text(
              'InstaFlow',
              style: theme.textTheme.titleMedium
                  ?.copyWith(fontWeight: FontWeight.bold),
            ),
          ],
        ),
        actions: [
          // Create Button (+) with 100ms compression
          Padding(
            padding: const EdgeInsets.only(right: 12.0),
            child: TactileButton(
              height: 38,
              onPressed: () {
                Navigator.of(context).pushNamed(AppRoutes.automationEditor);
              },
              child: const Row(
                children: [
                  Icon(Icons.add_rounded, size: 18),
                  SizedBox(width: 4),
                  Text('New',
                      style:
                          TextStyle(fontSize: 13, fontWeight: FontWeight.bold)),
                ],
              ),
            ),
          ),
        ],
      ),
      bottomNavigationBar: BottomNavShell(
        currentIndex: 2,
        onTap: _onNavTap,
      ),
      body: SafeArea(
        child: RefreshIndicator(
          onRefresh: () async => ref.refresh(automationListProvider),
          color: theme.colorScheme.primary,
          child: SingleChildScrollView(
            physics: const AlwaysScrollableScrollPhysics(),
            padding:
                const EdgeInsets.symmetric(horizontal: 20.0, vertical: 16.0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Screen Title
                Text(
                  'Automations',
                  style: theme.textTheme.headlineMedium?.copyWith(
                    fontWeight: FontWeight.w700,
                    letterSpacing: -0.4,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  _accountSummary(accountsAsync, automationsAsync),
                  style: theme.textTheme.bodyMedium?.copyWith(
                    color: theme.colorScheme.onSurfaceVariant,
                  ),
                ),
                const SizedBox(height: 16),

                // Filter Chips Row (200ms gliding indicator)
                _buildFilterChips(theme, isReduced),

                const SizedBox(height: 20),

                // Automations List Async View
                AsyncView<List<AutomationModel>>(
                  value: automationsAsync,
                  onRetry: () => ref.refresh(automationListProvider),
                  loading: () => _buildSkeletonList(),
                  data: (items) {
                    var displayItems = items;
                    if (_onlyActive) {
                      displayItems =
                          displayItems.where((i) => i.isActive).toList();
                    }

                    if (displayItems.isEmpty) {
                      return _buildEmptyListState(theme);
                    }

                    return _buildListItems(displayItems, theme, isReduced);
                  },
                ),

                _buildDefaultReplyEntry(accountsAsync, theme),

                const SizedBox(height: 20),
              ],
            ),
          ),
        ),
      ),
    );
  }

  String _accountSummary(AsyncValue<List<InstagramAccountModel>> accountsAsync,
      AsyncValue<List<AutomationModel>> automationsAsync) {
    final accounts = accountsAsync.valueOrNull ?? const [];
    final connected = accounts.where((account) => account.isConnected).toList();
    final count = automationsAsync.valueOrNull?.length ?? 0;
    return '${connected.isEmpty ? 'No connected account' : '@${connected.first.username}'} • $count configured';
  }

  Widget _buildDefaultReplyEntry(
      AsyncValue<List<InstagramAccountModel>> accountsAsync, ThemeData theme) {
    final accounts = accountsAsync.valueOrNull ?? const [];
    final connected = accounts.where((account) => account.isConnected).toList();
    if (connected.isEmpty) return const SizedBox.shrink();
    final account = connected.first;
    final value = ref.watch(defaultReplyProvider(account.id));
    return value.when(
      loading: () => const SizedBox.shrink(),
      error: (_, __) => const SizedBox.shrink(),
      data: (reply) => TactileCard(
        margin: const EdgeInsets.only(top: 4, bottom: 12),
        padding: const EdgeInsets.all(16),
        onTap: () => Navigator.of(context).push(MaterialPageRoute(
            builder: (_) => AutomationEditorScreen(
                account: account, existingDefaultReply: reply))),
        child: Row(children: [
          Icon(Icons.reply_rounded,
              color: reply.enabled
                  ? theme.colorScheme.primary
                  : theme.colorScheme.onSurfaceVariant),
          const SizedBox(width: 12),
          Expanded(
              child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                Text('Default Reply',
                    style: theme.textTheme.bodyMedium
                        ?.copyWith(fontWeight: FontWeight.w700)),
                Text(reply.enabled ? 'Enabled for unmatched DMs' : 'Disabled',
                    style: theme.textTheme.bodySmall
                        ?.copyWith(color: theme.colorScheme.onSurfaceVariant)),
              ])),
          const Icon(Icons.chevron_right_rounded),
        ]),
      ),
    );
  }

  Widget _buildFilterChips(ThemeData theme, bool isReduced) {
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      child: Row(
        children: [
          // All Types Dropdown Chip
          TactileCard(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
            borderRadius: 20,
            onTap: () {},
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(
                  'All types',
                  style: theme.textTheme.bodySmall
                      ?.copyWith(fontWeight: FontWeight.w600),
                ),
                const SizedBox(width: 4),
                Icon(Icons.keyboard_arrow_down_rounded,
                    size: 16, color: theme.colorScheme.onSurfaceVariant),
              ],
            ),
          ),
          const SizedBox(width: 8),

          // Active Toggle Chip
          GestureDetector(
            onTap: () {
              setState(() => _onlyActive = !_onlyActive);
            },
            child: AnimatedContainer(
              duration:
                  isReduced ? Duration.zero : const Duration(milliseconds: 200),
              curve: MotionTokens.easeOutCubic,
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 7),
              decoration: BoxDecoration(
                color: _onlyActive ? theme.colorScheme.primary : Colors.white,
                borderRadius: BorderRadius.circular(20),
                border: Border.all(
                  color: _onlyActive
                      ? theme.colorScheme.primary
                      : const Color(0xFFE8E2E3),
                ),
              ),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Container(
                    width: 7,
                    height: 7,
                    decoration: BoxDecoration(
                      color:
                          _onlyActive ? Colors.white : const Color(0xFF15803D),
                      shape: BoxShape.circle,
                    ),
                  ),
                  const SizedBox(width: 6),
                  Text(
                    'Active',
                    style: theme.textTheme.bodySmall?.copyWith(
                      fontWeight: FontWeight.w600,
                      color: _onlyActive
                          ? Colors.white
                          : theme.colorScheme.onSurface,
                    ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(width: 8),

          // Account Chip
          TactileCard(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
            borderRadius: 20,
            onTap: () {},
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(Icons.person_outline_rounded,
                    size: 14, color: theme.colorScheme.primary),
                const SizedBox(width: 4),
                Text(
                  'Account',
                  style: theme.textTheme.bodySmall
                      ?.copyWith(fontWeight: FontWeight.w600),
                ),
                const SizedBox(width: 2),
                Icon(Icons.keyboard_arrow_down_rounded,
                    size: 16, color: theme.colorScheme.onSurfaceVariant),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildListItems(
      List<AutomationModel> items, ThemeData theme, bool isReduced) {
    return Column(
      children: items.map((item) {
        IconData icon;
        if (item.triggerType == AutomationTriggerType.commentKeyword) {
          icon = Icons.chat_bubble_rounded;
        } else if (item.triggerType == AutomationTriggerType.dmKeyword) {
          icon = Icons.send_rounded;
        } else if (item.triggerType == AutomationTriggerType.allComments) {
          icon = Icons.mode_comment_outlined;
        } else {
          icon = Icons.reply_rounded;
        }

        String triggerDesc = '';
        if (item.keyword != null) {
          triggerDesc = 'keyword "${item.keyword}"';
          if (item.postTitle != null) {
            triggerDesc += ' on ${item.postTitle}';
          }
        } else if (item.postTitle != null) {
          triggerDesc = 'on ${item.postTitle}';
        } else {
          triggerDesc = item.appliesToAllPosts
              ? 'all eligible posts'
              : 'fallback for unmatched DMs';
        }

        return TactileCard(
          margin: const EdgeInsets.only(bottom: 12),
          padding: const EdgeInsets.all(16),
          onTap: () {
            Navigator.of(context).pushNamed(
              AppRoutes.automationDetail,
              arguments: item.id,
            );
          },
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                width: 38,
                height: 38,
                decoration: BoxDecoration(
                  color: item.isActive
                      ? theme.colorScheme.primary
                      : const Color(0xFFE5DFE1),
                  borderRadius: BorderRadius.circular(10),
                ),
                child: Icon(
                  icon,
                  color: item.isActive ? Colors.white : const Color(0xFF6B1421),
                  size: 18,
                ),
              ),
              const SizedBox(width: 14),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      item.typeDisplayName,
                      style: theme.textTheme.bodyMedium?.copyWith(
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      triggerDesc,
                      style: theme.textTheme.bodySmall?.copyWith(
                        color: theme.colorScheme.onSurfaceVariant,
                        fontSize: 12,
                      ),
                    ),
                    const SizedBox(height: 6),
                    Row(
                      children: [
                        StatusBadge(
                          status: item.isActive
                              ? BadgeStatus.active
                              : BadgeStatus.paused,
                        ),
                        const SizedBox(width: 8),
                        Text(
                          '${item.sentCount} sent',
                          style: theme.textTheme.bodySmall?.copyWith(
                            color: theme.colorScheme.onSurfaceVariant
                                .withOpacity(0.8),
                            fontSize: 11,
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
              // Quick Toggle Menu
              IconButton(
                icon: const Icon(Icons.more_vert_rounded, size: 20),
                onPressed: () => _toggleAutomationStatus(item),
                tooltip: item.isActive ? 'Pause rule' : 'Resume rule',
              ),
            ],
          ),
        );
      }).toList(),
    );
  }

  Widget _buildEmptyListState(ThemeData theme) {
    return TactileCard(
      padding: const EdgeInsets.all(28),
      child: Column(
        children: [
          Container(
            width: 60,
            height: 60,
            decoration: BoxDecoration(
              color: theme.colorScheme.primaryContainer,
              shape: BoxShape.circle,
            ),
            child: Icon(Icons.smart_toy_outlined,
                color: theme.colorScheme.primary, size: 30),
          ),
          const SizedBox(height: 16),
          Text(
            'No automations yet',
            style: theme.textTheme.titleMedium
                ?.copyWith(fontWeight: FontWeight.bold),
          ),
          const SizedBox(height: 6),
          Text(
            'Save time and stay consistent by automating your interactions.',
            textAlign: TextAlign.center,
            style: theme.textTheme.bodyMedium?.copyWith(
              color: theme.colorScheme.onSurfaceVariant,
            ),
          ),
          const SizedBox(height: 20),
          TactileButton(
            isFullWidth: true,
            onPressed: () {
              Navigator.of(context).pushNamed(AppRoutes.automationEditor);
            },
            child: const Text('Create automation'),
          ),
        ],
      ),
    );
  }

  Widget _buildSkeletonList() {
    return const Column(
      children: [
        SkeletonLoader(height: 88, borderRadius: 16),
        SizedBox(height: 10),
        SkeletonLoader(height: 88, borderRadius: 16),
        SizedBox(height: 10),
        SkeletonLoader(height: 88, borderRadius: 16),
      ],
    );
  }
}
