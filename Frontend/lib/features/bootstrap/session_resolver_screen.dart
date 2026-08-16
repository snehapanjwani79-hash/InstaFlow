import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../app/router.dart';
import '../../shared/widgets/app_logo.dart';
import '../../shared/widgets/motion_tokens.dart';
import '../../shared/widgets/tactile_card.dart';
import 'bootstrap_controller.dart';

class SessionResolverScreen extends ConsumerStatefulWidget {
  const SessionResolverScreen({super.key, this.incomingDeepLink});

  final String? incomingDeepLink;

  @override
  ConsumerState<SessionResolverScreen> createState() => _SessionResolverScreenState();
}

class _SessionResolverScreenState extends ConsumerState<SessionResolverScreen> with SingleTickerProviderStateMixin {
  late AnimationController _logoController;
  late Animation<double> _logoScaleAnimation;
  late Animation<double> _logoFadeAnimation;

  @override
  void initState() {
    super.initState();
    _logoController = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 280),
    );

    _logoScaleAnimation = Tween<double>(begin: 0.98, end: 1.0).animate(CurvedAnimation(
      parent: _logoController,
      curve: MotionTokens.easeOutCubic,
    ));

    _logoFadeAnimation = Tween<double>(begin: 0.0, end: 1.0).animate(CurvedAnimation(
      parent: _logoController,
      curve: MotionTokens.easeOutCubic,
    ));

    _logoController.forward();

    // Trigger bootstrap resolution
    WidgetsBinding.instance.addPostFrameCallback((_) {
      ref.read(bootstrapProvider.notifier).resolveSession(
        incomingDeepLink: widget.incomingDeepLink,
      );
    });
  }

  @override
  void dispose() {
    _logoController.dispose();
    super.dispose();
  }

  void _handleNavigation(BootstrapStatus status) {
    if (!mounted) return;
    if (status == BootstrapStatus.ready) {
      Navigator.of(context).pushReplacementNamed(AppRoutes.dashboard);
    } else if (status == BootstrapStatus.noAccount) {
      Navigator.of(context).pushReplacementNamed(AppRoutes.accounts);
    } else if (status == BootstrapStatus.unauthenticated) {
      Navigator.of(context).pushReplacementNamed(AppRoutes.auth);
    }
  }

  @override
  Widget build(BuildContext context) {
    final bootstrapState = ref.watch(bootstrapProvider);
    final theme = Theme.of(context);

    // Listen for bootstrap resolution to navigate
    ref.listen<BootstrapState>(bootstrapProvider, (previous, next) {
      if (next.isCompleted) {
        _handleNavigation(next.status);
      }
    });

    final isReduced = MotionTokens.isReducedMotion(context, ref);

    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 28.0),
          child: Column(
            children: [
              const Spacer(flex: 2),

              // Logo with 280ms 0.98 scale & fade
              AnimatedBuilder(
                animation: _logoController,
                builder: (context, child) => Transform.scale(
                  scale: isReduced ? 1.0 : _logoScaleAnimation.value,
                  child: Opacity(
                    opacity: isReduced ? 1.0 : _logoFadeAnimation.value,
                    child: child,
                  ),
                ),
                child: const AppLogo(height: 52),
              ),

              const SizedBox(height: 36),

              // Title & Subtitle
              Text(
                'Preparing InstaFlow',
                style: theme.textTheme.headlineMedium?.copyWith(
                  fontWeight: FontWeight.bold,
                  letterSpacing: -0.5,
                ),
              ),
              const SizedBox(height: 8),
              Text(
                'Restoring your session and getting things ready.',
                textAlign: TextAlign.center,
                style: theme.textTheme.bodyMedium?.copyWith(
                  color: theme.colorScheme.onSurfaceVariant,
                ),
              ),

              const SizedBox(height: 40),

              // 3-step Milestone Progress (Session -> Account -> Workspace)
              _buildMilestones(bootstrapState, theme, isReduced),

              const SizedBox(height: 36),

              // Finishing Connection Card
              _buildProgressCard(bootstrapState, theme),

              const SizedBox(height: 16),

              // Error / Offline Retry Card (6px lift fade)
              if (bootstrapState.hasError)
                _buildErrorCard(bootstrapState, theme, isReduced),

              const Spacer(flex: 3),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildMilestones(BootstrapState state, ThemeData theme, bool isReduced) {
    final milestones = [
      (BootstrapMilestone.session, 'Session'),
      (BootstrapMilestone.account, 'Account'),
      (BootstrapMilestone.workspace, 'Workspace'),
    ];

    final activeIndex = state.activeMilestone.index;

    return Row(
      children: List.generate(milestones.length * 2 - 1, (index) {
        if (index.isOdd) {
          final stepIndex = index ~/ 2;
          final isCompleted = stepIndex < activeIndex;
          return Expanded(
            child: AnimatedContainer(
              duration: isReduced ? Duration.zero : const Duration(milliseconds: 220),
              height: 2,
              color: isCompleted ? theme.colorScheme.primary : const Color(0xFFE8E2E3),
            ),
          );
        }

        final milestoneIndex = index ~/ 2;
        final milestone = milestones[milestoneIndex];
        final isDone = milestoneIndex < activeIndex || (state.isCompleted && state.status == BootstrapStatus.ready);
        final isActive = milestoneIndex == activeIndex && !state.isCompleted;

        return Column(
          children: [
            AnimatedContainer(
              duration: isReduced ? Duration.zero : const Duration(milliseconds: 220),
              width: 28,
              height: 28,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: isDone
                    ? theme.colorScheme.primary
                    : (isActive ? theme.colorScheme.primaryContainer : Colors.transparent),
                border: Border.all(
                  color: isDone || isActive ? theme.colorScheme.primary : const Color(0xFFD0C8CA),
                  width: 2,
                ),
              ),
              child: Center(
                child: isDone
                    ? const Icon(Icons.check, size: 16, color: Colors.white)
                    : (isActive
                        ? Container(
                            width: 8,
                            height: 8,
                            decoration: BoxDecoration(
                              color: theme.colorScheme.primary,
                              shape: BoxShape.circle,
                            ),
                          )
                        : const SizedBox.shrink()),
              ),
            ),
            const SizedBox(height: 6),
            Text(
              milestone.$2,
              style: theme.textTheme.bodySmall?.copyWith(
                fontSize: 11,
                fontWeight: isActive || isDone ? FontWeight.w600 : FontWeight.w500,
                color: isActive || isDone ? theme.colorScheme.primary : theme.colorScheme.onSurfaceVariant,
              ),
            ),
          ],
        );
      }),
    );
  }

  Widget _buildProgressCard(BootstrapState state, ThemeData theme) {
    return TactileCard(
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                width: 36,
                height: 36,
                decoration: BoxDecoration(
                  color: theme.colorScheme.primaryContainer,
                  borderRadius: BorderRadius.circular(10),
                ),
                child: Icon(
                  Icons.camera_alt_outlined,
                  size: 20,
                  color: theme.colorScheme.primary,
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Finishing Instagram connection',
                      style: theme.textTheme.bodyMedium?.copyWith(
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      'Checking your account securely...',
                      style: theme.textTheme.bodySmall?.copyWith(
                        color: theme.colorScheme.onSurfaceVariant,
                        fontSize: 12,
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 14),
          ClipRRect(
            borderRadius: BorderRadius.circular(4),
            child: LinearProgressIndicator(
              value: state.progress,
              minHeight: 4,
              backgroundColor: const Color(0xFFF0ECEE),
              valueColor: AlwaysStoppedAnimation<Color>(theme.colorScheme.primary),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildErrorCard(BootstrapState state, ThemeData theme, bool isReduced) {
    return TweenAnimationBuilder<double>(
      tween: Tween<double>(begin: isReduced ? 0 : 6, end: 0),
      duration: const Duration(milliseconds: 220),
      curve: MotionTokens.easeOutCubic,
      builder: (context, translateY, child) => Transform.translate(
        offset: Offset(0, translateY),
        child: child,
      ),
      child: TactileCard(
        borderColor: const Color(0xFFFCDADF),
        backgroundColor: const Color(0xFFFFF7F8),
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
        child: Row(
          children: [
            Container(
              padding: const EdgeInsets.all(6),
              decoration: const BoxDecoration(
                color: Color(0xFFFEE2E2),
                shape: BoxShape.circle,
              ),
              child: const Icon(Icons.wifi_off_rounded, size: 16, color: Color(0xFFB91C1C)),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Having trouble connecting?',
                    style: theme.textTheme.bodyMedium?.copyWith(
                      fontWeight: FontWeight.w600,
                      fontSize: 13,
                    ),
                  ),
                  Text(
                    state.errorMessage ?? "We'll keep trying or you can retry.",
                    style: theme.textTheme.bodySmall?.copyWith(
                      color: theme.colorScheme.onSurfaceVariant,
                      fontSize: 11,
                    ),
                  ),
                ],
              ),
            ),
            TextButton(
              onPressed: () {
                ref.read(bootstrapProvider.notifier).resolveSession(
                  incomingDeepLink: widget.incomingDeepLink,
                );
              },
              style: TextButton.styleFrom(
                foregroundColor: theme.colorScheme.primary,
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
              ),
              child: const Text('Retry', style: TextStyle(fontWeight: FontWeight.w700)),
            ),
          ],
        ),
      ),
    );
  }
}
