import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../app/router.dart';
import '../../core/api/api_error.dart';
import '../../core/widgets/async_view.dart';
import '../../shared/widgets/app_bottom_sheet.dart';
import '../../shared/widgets/app_logo.dart';
import '../../shared/widgets/bottom_nav_shell.dart';
import '../../shared/widgets/motion_tokens.dart';
import '../../shared/widgets/skeleton_loader.dart';
import '../../shared/widgets/status_badge.dart';
import '../../shared/widgets/tactile_button.dart';
import '../../shared/widgets/tactile_card.dart';
import '../automations/automation_editor_screen.dart';
import 'instagram_controller.dart';
import 'instagram_models.dart';
import 'instagram_oauth.dart';

class AccountsScreen extends ConsumerStatefulWidget {
  const AccountsScreen({super.key});

  @override
  ConsumerState<AccountsScreen> createState() => _AccountsScreenState();
}

class _AccountsScreenState extends ConsumerState<AccountsScreen>
    with SingleTickerProviderStateMixin {
  late AnimationController _refreshController;
  bool _showSuccessBanner = false;
  String? _disconnectingAccountId;

  @override
  void initState() {
    super.initState();
    _refreshController = AnimationController(
      vsync: this,
      duration: MotionTokens.refreshRotation,
    );
  }

  @override
  void dispose() {
    _refreshController.dispose();
    super.dispose();
  }

  Future<void> _handleRefresh() async {
    _refreshController.forward(from: 0.0);
    ref.invalidate(instagramAccountsProvider);
    await ref.read(instagramAccountsProvider.future);
  }

  Future<void> _startInstagramOAuth() async {
    try {
      await ref.read(instagramOAuthCoordinatorProvider).openAuthorization();
    } catch (error) {
      if (!mounted) return;
      final message = error is ApiError
          ? error.message
          : 'Unable to start Instagram authorization.';
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(message)),
      );
    }
  }

  void _onNavTap(int index) {
    if (index == 1) return;
    if (index == 0) {
      Navigator.of(context).pushReplacementNamed(AppRoutes.dashboard);
    } else if (index == 2) {
      Navigator.of(context).pushReplacementNamed(AppRoutes.automationList);
    } else if (index == 3) {
      Navigator.of(context).pushReplacementNamed(AppRoutes.settings);
    }
  }

  Future<void> _showDisconnectSheet(InstagramAccountModel account) async {
    final confirmed = await AppBottomSheet.show<bool>(
      context: context,
      builder: (context) {
        final theme = Theme.of(context);
        return Padding(
          padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 12),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Container(
                width: 52,
                height: 52,
                decoration: const BoxDecoration(
                  color: Color(0xFFFEE2E2),
                  shape: BoxShape.circle,
                ),
                child: const Icon(
                  Icons.priority_high_rounded,
                  color: Color(0xFFB91C1C),
                  size: 28,
                ),
              ),
              const SizedBox(height: 16),
              Text(
                'Disconnect @${account.username}?',
                style: theme.textTheme.titleMedium?.copyWith(
                  fontWeight: FontWeight.bold,
                ),
              ),
              const SizedBox(height: 8),
              Text(
                'Automations linked to this account will stop running.\nYou can reconnect anytime.',
                textAlign: TextAlign.center,
                style: theme.textTheme.bodyMedium?.copyWith(
                  color: theme.colorScheme.onSurfaceVariant,
                ),
              ),
              const SizedBox(height: 24),
              Row(
                children: [
                  Expanded(
                    child: TactileButton(
                      outlined: true,
                      onPressed: () => Navigator.of(context).pop(false),
                      child: const Text('Cancel'),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: TactileButton(
                      backgroundColor: const Color(0xFF8B1E2D),
                      onPressed: () => Navigator.of(context).pop(true),
                      child: const Text('Disconnect'),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 12),
            ],
          ),
        );
      },
    );

    if (confirmed == true && mounted) {
      setState(() => _disconnectingAccountId = account.id);
      // 260ms row collapse animation before deleting
      await Future.delayed(const Duration(milliseconds: 260));
      await ref.read(instagramAccountsProvider.notifier).disconnect(account.id);
      setState(() => _disconnectingAccountId = null);
    }
  }

  @override
  Widget build(BuildContext context) {
    final accountsAsync = ref.watch(instagramAccountsProvider);
    final oauthSuccess = ref.watch(instagramOAuthSuccessProvider);
    final oauthFailure = ref.watch(instagramOAuthFailureProvider);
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
          RotationTransition(
            turns: Tween<double>(begin: 0.0, end: 1.0).animate(CurvedAnimation(
              parent: _refreshController,
              curve: Curves.linear,
            )),
            child: IconButton(
              onPressed: _handleRefresh,
              icon: const Icon(Icons.refresh_rounded, size: 22),
              tooltip: 'Refresh accounts',
            ),
          ),
          const SizedBox(width: 8),
        ],
      ),
      bottomNavigationBar: BottomNavShell(
        currentIndex: 1,
        onTap: _onNavTap,
      ),
      body: SafeArea(
        child: RefreshIndicator(
          onRefresh: _handleRefresh,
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
                  'Instagram accounts',
                  style: theme.textTheme.headlineMedium?.copyWith(
                    fontWeight: FontWeight.w700,
                    letterSpacing: -0.4,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  'Choose where your automations run',
                  style: theme.textTheme.bodyMedium?.copyWith(
                    color: theme.colorScheme.onSurfaceVariant,
                  ),
                ),
                const SizedBox(height: 20),

                // Success Banner (280ms draw-in)
                if (_showSuccessBanner && oauthSuccess)
                  _buildSuccessBanner(theme, isReduced),
                if (oauthFailure != null) _buildFailureBanner(theme),

                const SizedBox(height: 16),

                // Accounts List Async View
                AsyncView<List<InstagramAccountModel>>(
                  value: accountsAsync,
                  onRetry: _handleRefresh,
                  loading: () => _buildSkeletonAccounts(),
                  data: (accounts) =>
                      _buildAccountsList(accounts, theme, isReduced),
                ),

                const SizedBox(height: 20),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildFailureBanner(ThemeData theme) {
    return Container(
      margin: const EdgeInsets.only(bottom: 24),
      padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 18),
      decoration: BoxDecoration(
        color: const Color(0xFFFFF1F2),
        border: Border.all(color: const Color(0xFFFDA4AF)),
        borderRadius: BorderRadius.circular(24),
      ),
      child: Row(
        children: [
          const Icon(Icons.error_outline_rounded, color: Color(0xFF9F1239)),
          const SizedBox(width: 12),
          Expanded(
            child: Text(
              'Instagram connection could not be completed. Please try again.',
              style: theme.textTheme.bodyMedium,
            ),
          ),
          IconButton(
            onPressed: () =>
                ref.read(instagramOAuthFailureProvider.notifier).state = null,
            icon: const Icon(Icons.close_rounded),
            tooltip: 'Dismiss',
          ),
        ],
      ),
    );
  }

  Widget _buildSuccessBanner(ThemeData theme, bool isReduced) {
    return TweenAnimationBuilder<double>(
      tween: Tween<double>(begin: 0.0, end: 1.0),
      duration: isReduced ? Duration.zero : MotionTokens.successDraw,
      curve: MotionTokens.easeOutCubic,
      builder: (context, value, child) => Opacity(
        opacity: isReduced ? 1.0 : value,
        child: child,
      ),
      child: TactileCard(
        backgroundColor: const Color(0xFFDCFCE7).withOpacity(0.5),
        borderColor: const Color(0xFF86EFAC),
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
        child: Row(
          children: [
            const Icon(Icons.check_circle_outline_rounded,
                size: 20, color: Color(0xFF15803D)),
            const SizedBox(width: 10),
            const Expanded(
              child: Text(
                'Connection complete — Your account is ready.',
                style: TextStyle(
                  color: Color(0xFF15803D),
                  fontSize: 13,
                  fontWeight: FontWeight.w600,
                ),
              ),
            ),
            GestureDetector(
              onTap: () => setState(() => _showSuccessBanner = false),
              child: Icon(Icons.close_rounded,
                  size: 18, color: const Color(0xFF15803D).withOpacity(0.7)),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildAccountsList(
      List<InstagramAccountModel> accounts, ThemeData theme, bool isReduced) {
    if (accounts.isEmpty) {
      return _buildEmptyAccountsState(theme);
    }

    return Column(
      children: [
        ...accounts.map((account) {
          final isCollapsing = _disconnectingAccountId == account.id;

          return AnimatedSize(
            duration:
                isReduced ? Duration.zero : const Duration(milliseconds: 260),
            curve: MotionTokens.easeOutCubic,
            child: isCollapsing
                ? const SizedBox.shrink()
                : _buildAccountCard(account, theme, isReduced),
          );
        }),

        const SizedBox(height: 12),

        // Connect Instagram (+ Add another account)
        TactileCard(
          onTap: _startInstagramOAuth,
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 16),
          child: Row(
            children: [
              Container(
                width: 36,
                height: 36,
                decoration: BoxDecoration(
                  color: theme.colorScheme.primaryContainer,
                  borderRadius: BorderRadius.circular(10),
                ),
                child: Icon(Icons.add_rounded,
                    color: theme.colorScheme.primary, size: 22),
              ),
              const SizedBox(width: 14),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Connect Instagram',
                      style: theme.textTheme.bodyMedium?.copyWith(
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                    Text(
                      'Add another account',
                      style: theme.textTheme.bodySmall?.copyWith(
                        color: theme.colorScheme.onSurfaceVariant,
                        fontSize: 12,
                      ),
                    ),
                  ],
                ),
              ),
              Icon(Icons.chevron_right_rounded,
                  color: theme.colorScheme.onSurfaceVariant, size: 20),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildAccountCard(
      InstagramAccountModel account, ThemeData theme, bool isReduced) {
    final isReauth = account.status == AccountStatus.reauthRequired;

    return TactileCard(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              // Instagram Gradient Avatar
              Container(
                width: 44,
                height: 44,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  gradient: const LinearGradient(
                    colors: [
                      Color(0xFFF58529),
                      Color(0xFFDD2A7B),
                      Color(0xFF8134AF)
                    ],
                    begin: Alignment.bottomLeft,
                    end: Alignment.topRight,
                  ),
                ),
                alignment: Alignment.center,
                child: const Icon(Icons.camera_alt_rounded,
                    color: Colors.white, size: 24),
              ),
              const SizedBox(width: 14),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      '@${account.username}',
                      style: theme.textTheme.titleMedium?.copyWith(
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                    const SizedBox(height: 2),
                    StatusBadge(
                      status: isReauth ? BadgeStatus.reauth : BadgeStatus.ready,
                      customLabel: account.statusMessage,
                    ),
                  ],
                ),
              ),
              // Selection Checkmark
              if (!isReauth)
                Container(
                  width: 24,
                  height: 24,
                  decoration: BoxDecoration(
                    color: theme.colorScheme.primary,
                    shape: BoxShape.circle,
                  ),
                  child: const Icon(Icons.check_rounded,
                      color: Colors.white, size: 16),
                )
              else
                Container(
                  width: 24,
                  height: 24,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    border:
                        Border.all(color: const Color(0xFFD0C8CA), width: 2),
                  ),
                ),
            ],
          ),

          const SizedBox(height: 16),
          const Divider(),
          const SizedBox(height: 12),

          // Contextual Action Buttons
          if (!isReauth)
            Row(
              children: [
                Expanded(
                  child: TactileButton(
                    outlined: true,
                    height: 40,
                    onPressed: () async {
                      final selected = await Navigator.of(context).pushNamed(
                        AppRoutes.postPicker,
                        arguments: account,
                      );
                      if (!mounted || selected is! PostMediaModel) {
                        return;
                      }
                      await Navigator.of(context).pushNamed(
                        AppRoutes.automationEditor,
                        arguments: AutomationEditorRouteArgs(
                          account: account,
                          selectedPost: selected,
                        ),
                      );
                    },
                    child: _buildAccountActionContent(
                      icon: Icons.grid_view_rounded,
                      label: 'Choose posts',
                    ),
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: TactileButton(
                    outlined: true,
                    height: 40,
                    onPressed: () {
                      // Open Instagram profile preview
                    },
                    child: _buildAccountActionContent(
                      icon: Icons.open_in_new_rounded,
                      label: 'Open',
                    ),
                  ),
                ),
              ],
            )
          else
            Row(
              children: [
                Expanded(
                  child: TactileButton(
                    height: 40,
                    onPressed: () async {
                      try {
                        await ref
                            .read(instagramOAuthCoordinatorProvider)
                            .openReconnect(account.id);
                      } on ApiError catch (error) {
                        if (mounted)
                          ScaffoldMessenger.of(context).showSnackBar(
                              SnackBar(content: Text(error.message)));
                      }
                    },
                    child: _buildAccountActionContent(
                      icon: Icons.refresh_rounded,
                      label: 'Reconnect',
                    ),
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: TactileButton(
                    outlined: true,
                    height: 40,
                    foregroundColor: const Color(0xFFB91C1C),
                    onPressed: () => _showDisconnectSheet(account),
                    child: _buildAccountActionContent(
                      icon: Icons.link_off_rounded,
                      label: 'Disconnect',
                    ),
                  ),
                ),
              ],
            ),
        ],
      ),
    );
  }

  Widget _buildAccountActionContent(
      {required IconData icon, required String label}) {
    return FittedBox(
      fit: BoxFit.scaleDown,
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 16),
          const SizedBox(width: 6),
          Text(label, style: const TextStyle(fontSize: 13)),
        ],
      ),
    );
  }

  Widget _buildEmptyAccountsState(ThemeData theme) {
    return TactileCard(
      padding: const EdgeInsets.all(28),
      child: Column(
        children: [
          Container(
            width: 64,
            height: 64,
            decoration: BoxDecoration(
              color: theme.colorScheme.primaryContainer,
              shape: BoxShape.circle,
            ),
            child: Icon(Icons.camera_alt_outlined,
                color: theme.colorScheme.primary, size: 32),
          ),
          const SizedBox(height: 16),
          Text(
            'No Instagram accounts connected',
            style: theme.textTheme.titleMedium
                ?.copyWith(fontWeight: FontWeight.bold),
          ),
          const SizedBox(height: 6),
          Text(
            'Connect your Instagram creator or business account to start automating DMs and comments.',
            textAlign: TextAlign.center,
            style: theme.textTheme.bodyMedium?.copyWith(
              color: theme.colorScheme.onSurfaceVariant,
            ),
          ),
          const SizedBox(height: 20),
          TactileButton(
            isFullWidth: true,
            onPressed: _startInstagramOAuth,
            child: const Text('Connect Instagram Account'),
          ),
        ],
      ),
    );
  }

  Widget _buildSkeletonAccounts() {
    return const Column(
      children: [
        SkeletonLoader(height: 150, borderRadius: 16),
        SizedBox(height: 12),
        SkeletonLoader(height: 150, borderRadius: 16),
        SizedBox(height: 12),
        SkeletonLoader(height: 60, borderRadius: 16),
      ],
    );
  }
}
