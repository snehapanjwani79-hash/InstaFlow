import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../app/router.dart';
import '../../core/widgets/async_view.dart';
import '../../shared/widgets/app_logo.dart';
import '../../shared/widgets/bottom_nav_shell.dart';
import '../../shared/widgets/metric_chart.dart';
import '../../shared/widgets/motion_tokens.dart';
import '../../shared/widgets/skeleton_loader.dart';
import '../../shared/widgets/tactile_card.dart';
import '../instagram/instagram_controller.dart';
import '../instagram/instagram_models.dart';
import '../automations/automation_api.dart';
import '../automations/automation_editor_screen.dart';
import '../executions/execution_screen.dart';
import '../../core/api/api_error.dart';
import 'dashboard_controller.dart';
import 'dashboard_models.dart';
import '../user/user_api.dart';

class DashboardScreen extends ConsumerStatefulWidget {
  const DashboardScreen({super.key});

  @override
  ConsumerState<DashboardScreen> createState() => _DashboardScreenState();
}

class _DashboardScreenState extends ConsumerState<DashboardScreen>
    with SingleTickerProviderStateMixin {
  late AnimationController _entranceController;
  int _currentNavIndex = 0;

  @override
  void initState() {
    super.initState();
    _entranceController = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 650),
    )..forward();
  }

  @override
  void dispose() {
    _entranceController.dispose();
    super.dispose();
  }

  void _onNavTap(int index) {
    if (index == _currentNavIndex) return;
    setState(() => _currentNavIndex = index);
    if (index == 1) {
      Navigator.of(context).pushReplacementNamed(AppRoutes.accounts);
    } else if (index == 2) {
      Navigator.of(context).pushReplacementNamed(AppRoutes.automationList);
    } else if (index == 3) {
      Navigator.of(context).pushReplacementNamed(AppRoutes.settings);
    }
  }

  @override
  Widget build(BuildContext context) {
    final summaryAsync = ref.watch(dashboardSummaryProvider);
    final selectedRange = ref.watch(selectedDateRangeProvider);
    final accountsAsync = ref.watch(instagramAccountsProvider);
    final currentUserAsync = ref.watch(currentUserProvider);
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
          IconButton(
            onPressed: () => ref.refresh(dashboardSummaryProvider),
            icon: const Icon(Icons.refresh_rounded, size: 22),
            tooltip: 'Refresh dashboard',
          ),
          IconButton(
            onPressed: () => Navigator.of(context).push(
                MaterialPageRoute(builder: (_) => const ExecutionScreen())),
            icon: const Icon(Icons.receipt_long_outlined, size: 22),
            tooltip: 'Execution logs',
          ),
          const SizedBox(width: 8),
        ],
      ),
      bottomNavigationBar: BottomNavShell(
        currentIndex: _currentNavIndex,
        onTap: _onNavTap,
      ),
      body: SafeArea(
        child: RefreshIndicator(
          onRefresh: () async => ref.refresh(dashboardSummaryProvider),
          color: theme.colorScheme.primary,
          child: SingleChildScrollView(
            physics: const AlwaysScrollableScrollPhysics(),
            padding:
                const EdgeInsets.symmetric(horizontal: 20.0, vertical: 16.0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _buildGreeting(currentUserAsync, theme),
                const SizedBox(height: 16),

                // Filters Row: Account Selector & Date Range
                _buildFiltersRow(
                    accountsAsync, selectedRange, theme, isReduced),

                const SizedBox(height: 20),

                // Async Content View
                AsyncView<DashboardSummaryModel>(
                  value: summaryAsync,
                  onRetry: () => ref.refresh(dashboardSummaryProvider),
                  loading: () => _buildSkeletonState(theme),
                  data: (summary) => _buildDataView(summary, theme, isReduced),
                ),

                const SizedBox(height: 20),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildGreeting(
      AsyncValue<CurrentUser> currentUserAsync, ThemeData theme) {
    final currentUser = currentUserAsync.valueOrNull;
    final greetingName = currentUser?.displayNameOrFallback;
    final greeting = greetingName == null || greetingName == 'there'
        ? 'Good morning'
        : 'Good morning, $greetingName';

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          greeting,
          style: theme.textTheme.headlineMedium?.copyWith(
            fontWeight: FontWeight.w700,
            letterSpacing: -0.4,
          ),
        ),
        if (currentUserAsync.hasError)
          Row(
            children: [
              Expanded(
                child: Text(
                  'Profile unavailable.',
                  style: theme.textTheme.bodySmall?.copyWith(
                    color: theme.colorScheme.onSurfaceVariant,
                  ),
                ),
              ),
              TextButton(
                onPressed: () => ref.invalidate(currentUserProvider),
                child: const Text('Retry'),
              ),
            ],
          ),
      ],
    );
  }

  Widget _buildFiltersRow(
    AsyncValue<List<InstagramAccountModel>> accountsAsync,
    DashboardDateRange selectedRange,
    ThemeData theme,
    bool isReduced,
  ) {
    final accounts =
        accountsAsync.valueOrNull ?? const <InstagramAccountModel>[];
    final selectedId = ref.watch(selectedAccountIdProvider);
    final selectedMatches =
        accounts.where((account) => account.id == selectedId).toList();
    final connectedMatches = accounts
        .where((account) => account.status == AccountStatus.connected)
        .toList();
    final selected = selectedMatches.isNotEmpty
        ? selectedMatches.first
        : connectedMatches.isNotEmpty
            ? connectedMatches.first
            : null;
    return Row(
      children: [
        // Account Selector Chip
        TactileCard(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
          borderRadius: 20,
          onTap: () {
            if (accounts.isEmpty) {
              Navigator.of(context).pushNamed(AppRoutes.accounts);
              return;
            }
            final next = accounts[
                (accounts.indexOf(selected ?? accounts.first) + 1) %
                    accounts.length];
            ref.read(selectedAccountIdProvider.notifier).state = next.id;
            ref.invalidate(dashboardSummaryProvider);
          },
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              Icon(Icons.camera_alt_outlined,
                  size: 16, color: theme.colorScheme.primary),
              const SizedBox(width: 6),
              Text(
                selected == null
                    ? 'Connect Instagram'
                    : '@${selected.username}',
                style: theme.textTheme.bodySmall?.copyWith(
                  fontWeight: FontWeight.w600,
                  color: theme.colorScheme.onSurface,
                ),
              ),
              const SizedBox(width: 4),
              Icon(Icons.keyboard_arrow_down_rounded,
                  size: 16, color: theme.colorScheme.onSurfaceVariant),
            ],
          ),
        ),
        const SizedBox(width: 10),

        // Date Range Selector (200ms indicator animation)
        TactileCard(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
          borderRadius: 20,
          onTap: () {
            final nextRange = selectedRange == DashboardDateRange.last7Days
                ? DashboardDateRange.last30Days
                : DashboardDateRange.last7Days;
            ref.read(selectedDateRangeProvider.notifier).state = nextRange;
          },
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              Icon(Icons.calendar_today_outlined,
                  size: 14, color: theme.colorScheme.primary),
              const SizedBox(width: 6),
              Text(
                selectedRange == DashboardDateRange.last7Days
                    ? 'Last 7 days'
                    : 'Last 30 days',
                style: theme.textTheme.bodySmall?.copyWith(
                  fontWeight: FontWeight.w600,
                  color: theme.colorScheme.onSurface,
                ),
              ),
              const SizedBox(width: 4),
              Icon(Icons.keyboard_arrow_down_rounded,
                  size: 16, color: theme.colorScheme.onSurfaceVariant),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildDataView(
      DashboardSummaryModel summary, ThemeData theme, bool isReduced) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Hero Metric Card with 600ms Left-to-Right Smoothed Curve Chart
        TactileCard(
          padding: const EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Count-up animated number
              TweenAnimationBuilder<int>(
                tween: IntTween(
                    begin: isReduced ? summary.responsesSent : 0,
                    end: summary.responsesSent),
                duration: const Duration(milliseconds: 600),
                curve: MotionTokens.easeOutCubic,
                builder: (context, value, child) => Text(
                  value.toString(),
                  style: theme.textTheme.headlineLarge?.copyWith(
                    fontWeight: FontWeight.bold,
                    color: theme.colorScheme.primary,
                    letterSpacing: -1,
                  ),
                ),
              ),
              const SizedBox(height: 2),
              Text(
                'responses sent',
                style: theme.textTheme.bodyMedium?.copyWith(
                  color: theme.colorScheme.onSurfaceVariant,
                  fontWeight: FontWeight.w500,
                ),
              ),
              const SizedBox(height: 6),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                decoration: BoxDecoration(
                  color: const Color(0xFFFBE8EC),
                  borderRadius: BorderRadius.circular(6),
                ),
                child: Text(
                  summary.growthPercentage,
                  style: theme.textTheme.bodySmall?.copyWith(
                    color: theme.colorScheme.primary,
                    fontWeight: FontWeight.w600,
                    fontSize: 11,
                  ),
                ),
              ),
              const SizedBox(height: 20),

              // 600ms Curve Chart
              MetricChart(
                values: summary.chartValues,
                labels: summary.chartLabels,
                height: 120,
              ),
            ],
          ),
        ),

        const SizedBox(height: 16),

        Text(
            '${summary.totalAutomations} automations • ${summary.activeAutomations} active • ${summary.pausedAutomations} paused',
            style: theme.textTheme.bodySmall
                ?.copyWith(color: theme.colorScheme.onSurfaceVariant)),
        const SizedBox(height: 12),

        // Summary Metric Pills: Events | No match | Failed
        _buildStatPills(summary, theme),

        const SizedBox(height: 20),

        // 4 Staggered Automation Rows (35ms stagger, 220ms duration)
        Text(
          'Automations summary',
          style: theme.textTheme.titleMedium
              ?.copyWith(fontWeight: FontWeight.w700),
        ),
        const SizedBox(height: 12),

        ...List.generate(summary.automationRowSummaries.length, (index) {
          final row = summary.automationRowSummaries[index];
          return _buildStaggeredRow(row, index, theme, isReduced);
        }),

        const SizedBox(height: 16),

        // Delay / Retry Card
        _buildDelayRetryCard(theme),
      ],
    );
  }

  Widget _buildStatPills(DashboardSummaryModel summary, ThemeData theme) {
    return Row(
      children: [
        Expanded(
          child: TactileCard(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 12),
            child: Row(
              children: [
                Icon(Icons.chat_bubble_outline_rounded,
                    size: 18, color: theme.colorScheme.primary),
                const SizedBox(width: 8),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Events',
                        style: theme.textTheme.bodySmall?.copyWith(
                            fontSize: 11,
                            color: theme.colorScheme.onSurfaceVariant),
                      ),
                      Text(
                        summary.totalEvents.toString(),
                        style: theme.textTheme.titleSmall
                            ?.copyWith(fontWeight: FontWeight.bold),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(width: 8),
        Expanded(
          child: TactileCard(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 12),
            child: Row(
              children: [
                Icon(Icons.person_off_outlined,
                    size: 18, color: theme.colorScheme.primary),
                const SizedBox(width: 8),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'No match',
                        style: theme.textTheme.bodySmall?.copyWith(
                            fontSize: 11,
                            color: theme.colorScheme.onSurfaceVariant),
                      ),
                      Text(
                        summary.noMatchCount.toString(),
                        style: theme.textTheme.titleSmall
                            ?.copyWith(fontWeight: FontWeight.bold),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(width: 8),
        Expanded(
          child: TactileCard(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 12),
            child: Row(
              children: [
                const Icon(Icons.cancel_outlined,
                    size: 18, color: Color(0xFFB91C1C)),
                const SizedBox(width: 8),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Failed',
                        style: theme.textTheme.bodySmall?.copyWith(
                            fontSize: 11,
                            color: theme.colorScheme.onSurfaceVariant),
                      ),
                      Text(
                        summary.failedCount.toString(),
                        style: theme.textTheme.titleSmall?.copyWith(
                            fontWeight: FontWeight.bold,
                            color: const Color(0xFFB91C1C)),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildStaggeredRow(
      DashboardAutomationRow row, int index, ThemeData theme, bool isReduced) {
    IconData icon;
    if (row.iconName == 'comment') {
      icon = Icons.chat_bubble_rounded;
    } else if (row.iconName == 'dm') {
      icon = Icons.send_rounded;
    } else if (row.iconName == 'all_comments') {
      icon = Icons.mode_comment_outlined;
    } else {
      icon = Icons.reply_rounded;
    }

    final rowCard = TactileCard(
      margin: const EdgeInsets.only(bottom: 10),
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
      onTap: () => _openAutomationRow(row),
      child: Row(
        children: [
          Container(
            width: 38,
            height: 38,
            decoration: BoxDecoration(
              color: row.isActive
                  ? theme.colorScheme.primary
                  : const Color(0xFFE5DFE1),
              borderRadius: BorderRadius.circular(10),
            ),
            child: Icon(icon,
                color: row.isActive ? Colors.white : const Color(0xFF6B1421),
                size: 18),
          ),
          const SizedBox(width: 14),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  row.type,
                  style: theme.textTheme.bodyMedium?.copyWith(
                    fontWeight: FontWeight.w600,
                  ),
                ),
                const SizedBox(height: 2),
                Text.rich(
                  TextSpan(
                    text: '${row.statusText} • ',
                    style: TextStyle(
                      color: row.isActive
                          ? const Color(0xFF15803D)
                          : const Color(0xFFB45309),
                      fontWeight: FontWeight.w600,
                      fontSize: 12,
                    ),
                    children: [
                      TextSpan(
                        text: row.metricsText,
                        style: TextStyle(
                          color: theme.colorScheme.onSurfaceVariant,
                          fontWeight: FontWeight.normal,
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          Icon(Icons.chevron_right_rounded,
              color: theme.colorScheme.onSurfaceVariant, size: 20),
        ],
      ),
    );

    if (isReduced) return rowCard;

    // 35ms stagger animation with 220ms entrance
    final delayMs = index * 35;
    return FutureBuilder(
      future: Future.delayed(Duration(milliseconds: delayMs)),
      builder: (context, snapshot) {
        if (snapshot.connectionState != ConnectionState.done) {
          return const SizedBox(height: 60);
        }
        return TweenAnimationBuilder<double>(
          tween: Tween<double>(begin: 0.0, end: 1.0),
          duration: const Duration(milliseconds: 220),
          curve: MotionTokens.easeOutCubic,
          builder: (context, value, child) => Opacity(
            opacity: value,
            child: Transform.translate(
              offset: Offset(0, (1 - value) * 10),
              child: child,
            ),
          ),
          child: rowCard,
        );
      },
    );
  }

  Future<void> _openAutomationRow(DashboardAutomationRow row) async {
    if (row.iconName != 'reply') {
      Navigator.of(context)
          .pushNamed(AppRoutes.automationDetail, arguments: row.id);
      return;
    }

    final accounts =
        ref.read(instagramAccountsProvider).valueOrNull ?? const [];
    InstagramAccountModel? account;
    for (final candidate in accounts) {
      if (candidate.id == row.accountId) {
        account = candidate;
        break;
      }
    }
    if (account == null) {
      for (final candidate in accounts) {
        if (candidate.isConnected) {
          account = candidate;
          break;
        }
      }
    }

    if (account == null) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(
            content:
                Text('Connect an Instagram account to edit Default Reply.')));
      }
      return;
    }
    final connectedAccount = account;

    try {
      final reply = await ref
          .read(automationApiProvider)
          .getDefaultReply(connectedAccount.id);
      if (!mounted) return;
      await Navigator.of(context).push(MaterialPageRoute(
          builder: (_) => AutomationEditorScreen(
              account: connectedAccount, existingDefaultReply: reply)));
      ref.invalidate(dashboardSummaryProvider);
    } on ApiError catch (error) {
      if (mounted) {
        ScaffoldMessenger.of(context)
            .showSnackBar(SnackBar(content: Text(error.message)));
      }
    }
  }

  Widget _buildDelayRetryCard(ThemeData theme) {
    return TactileCard(
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
      child: Row(
        children: [
          Icon(Icons.info_outline_rounded,
              size: 18, color: theme.colorScheme.onSurfaceVariant),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Some data may be delayed.',
                  style: theme.textTheme.bodySmall?.copyWith(
                    fontWeight: FontWeight.w600,
                  ),
                ),
                Text(
                  'Tap to retry and refresh your dashboard.',
                  style: theme.textTheme.bodySmall?.copyWith(
                    color: theme.colorScheme.onSurfaceVariant,
                    fontSize: 11,
                  ),
                ),
              ],
            ),
          ),
          TextButton(
            onPressed: () => ref.refresh(dashboardSummaryProvider),
            style: TextButton.styleFrom(
              foregroundColor: theme.colorScheme.primary,
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
            ),
            child: const Text('Retry',
                style: TextStyle(fontWeight: FontWeight.w700, fontSize: 13)),
          ),
        ],
      ),
    );
  }

  Widget _buildSkeletonState(ThemeData theme) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const SkeletonLoader(height: 220, borderRadius: 16),
        const SizedBox(height: 16),
        const Row(
          children: [
            Expanded(child: SkeletonLoader(height: 60, borderRadius: 12)),
            SizedBox(width: 8),
            Expanded(child: SkeletonLoader(height: 60, borderRadius: 12)),
            SizedBox(width: 8),
            Expanded(child: SkeletonLoader(height: 60, borderRadius: 12)),
          ],
        ),
        const SizedBox(height: 20),
        const SkeletonLoader(height: 64, borderRadius: 12),
        const SizedBox(height: 10),
        const SkeletonLoader(height: 64, borderRadius: 12),
        const SizedBox(height: 10),
        const SkeletonLoader(height: 64, borderRadius: 12),
      ],
    );
  }
}
