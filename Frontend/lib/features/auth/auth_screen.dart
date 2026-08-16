import 'package:clerk_flutter/clerk_flutter.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../app/router.dart';
import '../../core/auth/clerk_session_provider.dart';
import '../../core/auth/auth_token_provider.dart';
import '../../shared/widgets/app_logo.dart';
import '../../shared/widgets/motion_tokens.dart';
import '../../shared/widgets/tactile_button.dart';
import '../../shared/widgets/tactile_card.dart';

enum AuthMode {
  signIn,
  signUp,
  recovery,
}

class AuthScreen extends ConsumerStatefulWidget {
  const AuthScreen({super.key});

  @override
  ConsumerState<AuthScreen> createState() => _AuthScreenState();
}

class _AuthScreenState extends ConsumerState<AuthScreen>
    with SingleTickerProviderStateMixin {
  AuthMode _currentMode = AuthMode.signIn;
  bool _isLoading = false;
  bool _isSuccess = false;
  String? _errorMessage;

  Future<void> _handleContinue() async {
    setState(() {
      _isLoading = true;
      _errorMessage = null;
    });

    try {
      // Simulate Clerk provider authentication
      await Future.delayed(const Duration(milliseconds: 400));

      setState(() {
        _isLoading = false;
        _isSuccess = true;
      });

      // Sign in to session provider
      await ref.read(clerkSessionProvider.notifier).signInWithClerk(
            email: 'maya@example.com',
            displayName: 'Maya Chen',
          );

      // Success check draw hold (260ms) + Resolver handoff (300ms)
      await Future.delayed(const Duration(milliseconds: 360));

      if (mounted) {
        Navigator.of(context).pushReplacementNamed(AppRoutes.sessionResolver);
      }
    } catch (e) {
      setState(() {
        _isLoading = false;
        _errorMessage = 'Authentication cancelled. No changes were made.';
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final isReduced = MotionTokens.isReducedMotion(context, ref);
    final hasRealClerk = ref.watch(clerkAuthServiceProvider).isAvailable;
    final runtimeAuthRequired = ref.watch(runtimeAuthRequiredProvider);

    ref.listen<ClerkSession>(clerkSessionProvider, (previous, next) {
      if (hasRealClerk &&
          next.isAuthenticated &&
          previous?.isAuthenticated != true &&
          mounted) {
        Navigator.of(context).pushReplacementNamed(AppRoutes.sessionResolver);
      }
    });

    return Scaffold(
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              const SizedBox(height: 20),

              // App Logo
              const AppLogo(height: 44),

              const SizedBox(height: 28),

              // Title & Subtitle
              Text(
                'Clerk Authentication',
                style: theme.textTheme.headlineMedium?.copyWith(
                  fontWeight: FontWeight.bold,
                  letterSpacing: -0.5,
                ),
              ),
              const SizedBox(height: 6),
              Text(
                'Secure sign in, sign up, and account recovery through Clerk.',
                textAlign: TextAlign.center,
                style: theme.textTheme.bodyMedium?.copyWith(
                  color: theme.colorScheme.onSurfaceVariant,
                ),
              ),

              const SizedBox(height: 28),

              // The SDK owns the real sign-in/up/recovery modes at runtime.
              if (!hasRealClerk && !runtimeAuthRequired)
                _buildSegmentedControl(theme, isReduced),

              const SizedBox(height: 24),

              // Provider Panel with 180ms crossfade
              _buildProviderPanel(theme, isReduced),

              const SizedBox(height: 20),

              // Cancellation / Error inset
              if (_errorMessage != null) _buildErrorInset(theme, isReduced),

              const SizedBox(height: 24),

              // Footer Lock Notice
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Icon(Icons.lock_outline_rounded,
                      size: 16,
                      color:
                          theme.colorScheme.onSurfaceVariant.withOpacity(0.7)),
                  const SizedBox(width: 8),
                  Flexible(
                    child: Text(
                      'Success returns you to InstaFlow setup.\nYou\'ll be guided back after authentication.',
                      textAlign: TextAlign.center,
                      style: theme.textTheme.bodySmall?.copyWith(
                        color:
                            theme.colorScheme.onSurfaceVariant.withOpacity(0.8),
                        fontSize: 11,
                      ),
                    ),
                  ),
                ],
              ),

              const SizedBox(height: 20),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildSegmentedControl(ThemeData theme, bool isReduced) {
    final modes = [
      (AuthMode.signIn, 'Sign In', Icons.person_outline_rounded),
      (AuthMode.signUp, 'Sign Up', Icons.person_add_outlined),
      (AuthMode.recovery, 'Recovery', Icons.restore_rounded),
    ];

    return Container(
      height: 46,
      padding: const EdgeInsets.all(3),
      decoration: BoxDecoration(
        color: const Color(0xFFF2ECEE),
        borderRadius: BorderRadius.circular(24),
      ),
      child: Row(
        children: modes.map((m) {
          final isSelected = _currentMode == m.$1;
          return Expanded(
            child: GestureDetector(
              onTap: () {
                setState(() {
                  _currentMode = m.$1;
                  _errorMessage = null;
                });
              },
              child: AnimatedContainer(
                duration: isReduced
                    ? Duration.zero
                    : const Duration(milliseconds: 220),
                curve: MotionTokens.easeOutCubic,
                decoration: BoxDecoration(
                  color: isSelected
                      ? theme.colorScheme.primary
                      : Colors.transparent,
                  borderRadius: BorderRadius.circular(20),
                  boxShadow: isSelected
                      ? [
                          BoxShadow(
                            color: theme.colorScheme.primary.withOpacity(0.2),
                            blurRadius: 4,
                            offset: const Offset(0, 1),
                          ),
                        ]
                      : null,
                ),
                alignment: Alignment.center,
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Icon(
                      m.$3,
                      size: 15,
                      color: isSelected
                          ? Colors.white
                          : theme.colorScheme.onSurfaceVariant,
                    ),
                    const SizedBox(width: 6),
                    Text(
                      m.$2,
                      style: theme.textTheme.bodySmall?.copyWith(
                        fontWeight:
                            isSelected ? FontWeight.w700 : FontWeight.w500,
                        color: isSelected
                            ? Colors.white
                            : theme.colorScheme.onSurfaceVariant,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          );
        }).toList(),
      ),
    );
  }

  Widget _buildProviderPanel(ThemeData theme, bool isReduced) {
    final hasRealClerk = ref.watch(clerkAuthServiceProvider).isAvailable;
    final runtimeAuthRequired = ref.watch(runtimeAuthRequiredProvider);

    if (hasRealClerk) {
      return const TactileCard(
        padding: EdgeInsets.zero,
        child: ClerkAuthentication(),
      );
    }

    if (runtimeAuthRequired) {
      return TactileCard(
        padding: const EdgeInsets.all(24),
        child: Column(
          children: [
            Icon(
              Icons.lock_outline_rounded,
              size: 42,
              color: theme.colorScheme.primary,
            ),
            const SizedBox(height: 16),
            Text(
              'Clerk authentication is not configured.',
              textAlign: TextAlign.center,
              style: theme.textTheme.titleMedium?.copyWith(
                fontWeight: FontWeight.bold,
              ),
            ),
            const SizedBox(height: 8),
            Text(
              'Launch the app with a Clerk publishable key to sign in.',
              textAlign: TextAlign.center,
              style: theme.textTheme.bodySmall?.copyWith(
                color: theme.colorScheme.onSurfaceVariant,
              ),
            ),
          ],
        ),
      );
    }

    return TactileCard(
      padding: const EdgeInsets.all(24),
      child: AnimatedSwitcher(
        duration: isReduced ? Duration.zero : const Duration(milliseconds: 180),
        switchInCurve: MotionTokens.easeOutCubic,
        switchOutCurve: MotionTokens.easeOutCubic,
        child: _isSuccess
            ? _buildSuccessView(theme)
            : KeyedSubtree(
                key: ValueKey(_currentMode),
                child: Column(
                  children: [
                    // Shield Icon
                    Container(
                      width: 52,
                      height: 52,
                      decoration: BoxDecoration(
                        color: const Color(0xFFFBE8EC),
                        shape: BoxShape.circle,
                        border: Border.all(color: const Color(0xFFE8B2BC)),
                      ),
                      child: Icon(
                        Icons.shield_outlined,
                        size: 26,
                        color: theme.colorScheme.primary,
                      ),
                    ),
                    const SizedBox(height: 16),

                    // Provider Heading
                    Text(
                      _currentMode == AuthMode.recovery
                          ? 'Recover your account\nby Clerk'
                          : 'Secure authentication\nby Clerk',
                      textAlign: TextAlign.center,
                      style: theme.textTheme.titleMedium?.copyWith(
                        fontWeight: FontWeight.bold,
                        height: 1.3,
                      ),
                    ),
                    const SizedBox(height: 8),

                    // Explanatory Text
                    Text(
                      _currentMode == AuthMode.recovery
                          ? "We'll help you securely recover access to your account."
                          : "Your credentials are securely managed by Clerk.\nWe never store or access your passwords.",
                      textAlign: TextAlign.center,
                      style: theme.textTheme.bodySmall?.copyWith(
                        color: theme.colorScheme.onSurfaceVariant,
                        height: 1.4,
                      ),
                    ),

                    const SizedBox(height: 24),

                    // Primary Continue with Clerk Button (100ms press compression)
                    TactileButton(
                      isFullWidth: true,
                      height: 50,
                      isLoading: _isLoading,
                      onPressed: _handleContinue,
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Container(
                            width: 20,
                            height: 20,
                            decoration: const BoxDecoration(
                              color: Colors.white,
                              shape: BoxShape.circle,
                            ),
                            alignment: Alignment.center,
                            child: Text(
                              'C',
                              style: TextStyle(
                                color: theme.colorScheme.primary,
                                fontWeight: FontWeight.bold,
                                fontSize: 13,
                              ),
                            ),
                          ),
                          const SizedBox(width: 10),
                          const Text('Continue with Clerk'),
                        ],
                      ),
                    ),

                    const SizedBox(height: 16),

                    // Contextual Action Link
                    if (_currentMode != AuthMode.recovery)
                      GestureDetector(
                        onTap: () =>
                            setState(() => _currentMode = AuthMode.recovery),
                        child: Text.rich(
                          TextSpan(
                            text: 'Forgot your password? ',
                            style: theme.textTheme.bodySmall?.copyWith(
                              color: theme.colorScheme.onSurfaceVariant,
                            ),
                            children: [
                              TextSpan(
                                text: 'Start recovery',
                                style: TextStyle(
                                  color: theme.colorScheme.primary,
                                  fontWeight: FontWeight.w700,
                                ),
                              ),
                            ],
                          ),
                        ),
                      )
                    else
                      GestureDetector(
                        onTap: () =>
                            setState(() => _currentMode = AuthMode.signIn),
                        child: Text(
                          'Back to Sign In',
                          style: theme.textTheme.bodySmall?.copyWith(
                            color: theme.colorScheme.primary,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                      ),
                  ],
                ),
              ),
      ),
    );
  }

  Widget _buildSuccessView(ThemeData theme) {
    return Column(
      key: const ValueKey('auth_success'),
      children: [
        Container(
          width: 56,
          height: 56,
          decoration: BoxDecoration(
            color: const Color(0xFFDCFCE7),
            shape: BoxShape.circle,
            border: Border.all(color: const Color(0xFF15803D).withOpacity(0.3)),
          ),
          child: const Icon(
            Icons.check_rounded,
            size: 32,
            color: Color(0xFF15803D),
          ),
        ),
        const SizedBox(height: 16),
        Text(
          'Authentication successful',
          style: theme.textTheme.titleMedium?.copyWith(
            fontWeight: FontWeight.bold,
          ),
        ),
        const SizedBox(height: 6),
        Text(
          'Secure handoff to complete your session.',
          style: theme.textTheme.bodySmall?.copyWith(
            color: theme.colorScheme.onSurfaceVariant,
          ),
        ),
        const SizedBox(height: 20),
        SizedBox(
          width: 24,
          height: 24,
          child: CircularProgressIndicator(
            strokeWidth: 2,
            valueColor:
                AlwaysStoppedAnimation<Color>(theme.colorScheme.primary),
          ),
        ),
      ],
    );
  }

  Widget _buildErrorInset(ThemeData theme, bool isReduced) {
    return TweenAnimationBuilder<double>(
      tween: Tween<double>(begin: isReduced ? 0 : 6, end: 0),
      duration: const Duration(milliseconds: 180),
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
              child: const Icon(Icons.close_rounded,
                  size: 16, color: Color(0xFFB91C1C)),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Authentication cancelled',
                    style: theme.textTheme.bodyMedium?.copyWith(
                      fontWeight: FontWeight.w600,
                      fontSize: 13,
                    ),
                  ),
                  Text(
                    'No changes were made. Try again when ready.',
                    style: theme.textTheme.bodySmall?.copyWith(
                      color: theme.colorScheme.onSurfaceVariant,
                      fontSize: 11,
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
