import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../app/router.dart';
import '../../core/auth/clerk_session_provider.dart';
import '../../shared/widgets/app_bottom_sheet.dart';
import '../../shared/widgets/app_logo.dart';
import '../../shared/widgets/app_text_field.dart';
import '../../shared/widgets/bottom_nav_shell.dart';
import '../../shared/widgets/motion_tokens.dart';
import '../../shared/widgets/tactile_button.dart';
import '../../shared/widgets/tactile_card.dart';
import '../user/user_api.dart';

class SettingsScreen extends ConsumerStatefulWidget {
  const SettingsScreen({super.key});

  @override
  ConsumerState<SettingsScreen> createState() => _SettingsScreenState();
}

class _SettingsScreenState extends ConsumerState<SettingsScreen> {
  late TextEditingController _nameController;
  late TextEditingController _avatarController;
  String? _profileUserId;

  bool _isSaving = false;
  bool _showSavedBanner = false;
  String? _errorMessage;

  @override
  void initState() {
    super.initState();
    _nameController = TextEditingController();
    _avatarController = TextEditingController();
  }

  @override
  void dispose() {
    _nameController.dispose();
    _avatarController.dispose();
    super.dispose();
  }

  void _onNavTap(int index) {
    if (index == 3) return;
    if (index == 0) {
      Navigator.of(context).pushReplacementNamed(AppRoutes.dashboard);
    } else if (index == 1) {
      Navigator.of(context).pushReplacementNamed(AppRoutes.accounts);
    } else if (index == 2) {
      Navigator.of(context).pushReplacementNamed(AppRoutes.automationList);
    }
  }

  Future<void> _handleSaveProfile() async {
    setState(() {
      _isSaving = true;
      _showSavedBanner = false;
      _errorMessage = null;
    });

    await Future.delayed(const Duration(milliseconds: 250));

    ref.read(clerkSessionProvider.notifier).updateProfile(
          displayName: _nameController.text.trim(),
          avatarUrl: _avatarController.text.trim(),
        );

    setState(() {
      _isSaving = false;
      _showSavedBanner = true;
    });
  }

  Future<void> _showSignOutSheet() async {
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
                child: const Icon(Icons.logout_rounded,
                    color: Color(0xFFB91C1C), size: 26),
              ),
              const SizedBox(height: 16),
              Text(
                'Sign out of InstaFlow?',
                style: theme.textTheme.titleMedium
                    ?.copyWith(fontWeight: FontWeight.bold),
              ),
              const SizedBox(height: 8),
              Text(
                'You\'ll return to secure authentication.',
                textAlign: TextAlign.center,
                style: theme.textTheme.bodyMedium
                    ?.copyWith(color: theme.colorScheme.onSurfaceVariant),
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
                      child: const Text('Sign out'),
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
      await ref.read(clerkSessionProvider.notifier).signOut();
      ref.invalidate(currentUserProvider);
      if (mounted) {
        Navigator.of(context).pushReplacementNamed(AppRoutes.sessionResolver);
      }
    }
  }

  void _syncProfileControllers(UserProfile profile) {
    if (_profileUserId == profile.id) return;
    _profileUserId = profile.id;
    _nameController.text = profile.displayName ?? '';
    _avatarController.text = profile.avatarUrl ?? '';
  }

  @override
  Widget build(BuildContext context) {
    final currentUserAsync = ref.watch(currentUserProvider);
    final currentUser = currentUserAsync.valueOrNull;
    final profile = currentUser?.user;
    if (profile != null) _syncProfileControllers(profile);

    final displayName = currentUser?.displayNameOrFallback ??
        (currentUserAsync.isLoading
            ? 'Loading profile…'
            : 'Profile unavailable');
    final email = currentUser?.emailOrFallback ??
        (currentUserAsync.isLoading ? 'Loading email…' : 'Email unavailable');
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
      ),
      bottomNavigationBar: BottomNavShell(
        currentIndex: 3,
        onTap: _onNavTap,
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.symmetric(horizontal: 20.0, vertical: 16.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Title & Subtitle
              Text(
                'Settings',
                style: theme.textTheme.headlineMedium?.copyWith(
                  fontWeight: FontWeight.w700,
                  letterSpacing: -0.4,
                ),
              ),
              const SizedBox(height: 4),
              Text(
                'Profile and account controls',
                style: theme.textTheme.bodyMedium?.copyWith(
                  color: theme.colorScheme.onSurfaceVariant,
                ),
              ),
              const SizedBox(height: 20),

              // Profile card sourced from the authenticated backend user.
              TactileCard(
                padding: const EdgeInsets.all(16),
                child: Row(
                  children: [
                    CircleAvatar(
                      radius: 26,
                      backgroundImage: profile?.avatarUrl != null &&
                              profile!.avatarUrl!.isNotEmpty
                          ? NetworkImage(profile.avatarUrl!)
                          : const AssetImage('assets/images/logo-v.png')
                              as ImageProvider,
                    ),
                    const SizedBox(width: 14),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            displayName,
                            style: theme.textTheme.titleMedium
                                ?.copyWith(fontWeight: FontWeight.bold),
                          ),
                          const SizedBox(height: 2),
                          Row(
                            children: [
                              Icon(Icons.mail_outline_rounded,
                                  size: 13,
                                  color: theme.colorScheme.onSurfaceVariant),
                              const SizedBox(width: 4),
                              Text(
                                email,
                                style: theme.textTheme.bodySmall?.copyWith(
                                    color: theme.colorScheme.onSurfaceVariant),
                              ),
                            ],
                          ),
                          const SizedBox(height: 2),
                          Text(
                            'Identity managed by Clerk',
                            style: theme.textTheme.bodySmall?.copyWith(
                              color: theme.colorScheme.primary,
                              fontSize: 11,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                          if (currentUserAsync.hasError)
                            Row(
                              children: [
                                Expanded(
                                  child: Text(
                                    'Unable to load the latest profile.',
                                    style: theme.textTheme.bodySmall?.copyWith(
                                      color: theme.colorScheme.error,
                                      fontSize: 11,
                                    ),
                                  ),
                                ),
                                TextButton(
                                  onPressed: () =>
                                      ref.invalidate(currentUserProvider),
                                  child: const Text('Retry'),
                                ),
                              ],
                            ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),

              const SizedBox(height: 20),

              // Edit Profile Form
              Text('Edit profile',
                  style: theme.textTheme.titleMedium
                      ?.copyWith(fontWeight: FontWeight.bold)),
              const SizedBox(height: 10),

              AppTextField(
                controller: _nameController,
                label: 'Display name',
                hint: 'Your name',
              ),
              const SizedBox(height: 12),

              AppTextField(
                controller: _avatarController,
                label: 'Avatar URL',
                hint: 'https://example.com/avatar.jpg',
              ),
              const SizedBox(height: 16),

              // Save Profile Button (100ms press compression)
              TactileButton(
                isFullWidth: true,
                isLoading: _isSaving,
                onPressed: _handleSaveProfile,
                child: const Text('Save profile'),
              ),

              const SizedBox(height: 12),

              // Profile Saved Success Banner / Error Banner (220ms)
              if (_showSavedBanner)
                TactileCard(
                  backgroundColor: const Color(0xFFDCFCE7).withOpacity(0.5),
                  borderColor: const Color(0xFF86EFAC),
                  padding:
                      const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                  child: const Row(
                    children: [
                      Icon(Icons.check_circle_outline_rounded,
                          color: Color(0xFF15803D), size: 18),
                      SizedBox(width: 10),
                      Text('Profile saved',
                          style: TextStyle(
                              color: Color(0xFF15803D),
                              fontWeight: FontWeight.w600,
                              fontSize: 13)),
                      Spacer(),
                      Text('Just now',
                          style: TextStyle(
                              color: Color(0xFF15803D), fontSize: 11)),
                    ],
                  ),
                ),

              if (_errorMessage != null)
                TactileCard(
                  backgroundColor: const Color(0xFFFEE2E2),
                  borderColor: const Color(0xFFFCA5A5),
                  padding:
                      const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                  child: Row(
                    children: [
                      const Icon(Icons.error_outline_rounded,
                          color: Color(0xFFB91C1C), size: 18),
                      const SizedBox(width: 10),
                      Expanded(
                        child: Text(
                          _errorMessage!,
                          style: const TextStyle(
                              color: Color(0xFFB91C1C), fontSize: 12),
                        ),
                      ),
                      TextButton(
                        onPressed: _handleSaveProfile,
                        child: const Text('Retry',
                            style: TextStyle(
                                color: Color(0xFFB91C1C),
                                fontWeight: FontWeight.bold)),
                      ),
                    ],
                  ),
                ),

              const SizedBox(height: 24),

              // Live Reduced Motion Toggle (For interactive verification & accessibility)
              TactileCard(
                padding: const EdgeInsets.all(16),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Row(
                      children: [
                        Icon(Icons.accessibility_new_rounded,
                            color: theme.colorScheme.primary, size: 22),
                        const SizedBox(width: 12),
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text('Reduced Motion Mode',
                                style: theme.textTheme.bodyMedium
                                    ?.copyWith(fontWeight: FontWeight.w600)),
                            Text('Crossfades only, no travel/scale',
                                style: theme.textTheme.bodySmall
                                    ?.copyWith(fontSize: 11)),
                          ],
                        ),
                      ],
                    ),
                    Switch(
                      value: isReduced,
                      onChanged: (val) {
                        ref.read(reducedMotionOverrideProvider.notifier).state =
                            val;
                      },
                      activeColor: theme.colorScheme.primary,
                    ),
                  ],
                ),
              ),

              const SizedBox(height: 16),

              // Settings List Tiles (Privacy, Support, Delete, Sign out)
              TactileCard(
                padding:
                    const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                child: Column(
                  children: [
                    _buildSettingsTile(
                      icon: Icons.lock_outline_rounded,
                      title: 'Privacy',
                      subtitle:
                          'Control what data is collected and how it\'s used.',
                      onTap: () {},
                      theme: theme,
                    ),
                    const Divider(height: 1),
                    _buildSettingsTile(
                      icon: Icons.help_outline_rounded,
                      title: 'Support',
                      subtitle: 'Get help and view resources.',
                      onTap: () {},
                      theme: theme,
                    ),
                    const Divider(height: 1),
                    _buildSettingsTile(
                      icon: Icons.delete_outline_rounded,
                      title: 'Delete account',
                      subtitle: 'Permanently delete your account and data.',
                      isDestructive: true,
                      onTap: () {},
                      theme: theme,
                    ),
                    const Divider(height: 1),
                    _buildSettingsTile(
                      icon: Icons.logout_rounded,
                      title: 'Sign out',
                      subtitle: 'Return to secure authentication.',
                      isDestructive: true,
                      onTap: _showSignOutSheet,
                      theme: theme,
                    ),
                  ],
                ),
              ),

              const SizedBox(height: 30),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildSettingsTile({
    required IconData icon,
    required String title,
    required String subtitle,
    required VoidCallback onTap,
    required ThemeData theme,
    bool isDestructive = false,
  }) {
    final fg =
        isDestructive ? const Color(0xFFB91C1C) : theme.colorScheme.onSurface;
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(8),
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 12.0),
        child: Row(
          children: [
            Icon(icon,
                size: 20,
                color: isDestructive
                    ? const Color(0xFFB91C1C)
                    : theme.colorScheme.primary),
            const SizedBox(width: 14),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(title,
                      style: theme.textTheme.bodyMedium
                          ?.copyWith(fontWeight: FontWeight.w600, color: fg)),
                  Text(subtitle,
                      style: theme.textTheme.bodySmall?.copyWith(
                          color: theme.colorScheme.onSurfaceVariant,
                          fontSize: 11)),
                ],
              ),
            ),
            Icon(Icons.chevron_right_rounded,
                color: theme.colorScheme.onSurfaceVariant, size: 18),
          ],
        ),
      ),
    );
  }
}
