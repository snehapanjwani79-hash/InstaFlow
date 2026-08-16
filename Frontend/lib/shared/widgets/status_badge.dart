import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'motion_tokens.dart';

enum BadgeStatus {
  active,
  paused,
  draft,
  reauth,
  error,
  ready,
  connecting,
}

/// Status badge with 240ms synchronized dot/label morph.
class StatusBadge extends ConsumerWidget {
  const StatusBadge({
    super.key,
    required this.status,
    this.customLabel,
    this.showDot = true,
  });

  final BadgeStatus status;
  final String? customLabel;
  final bool showDot;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);
    final isReduced = MotionTokens.isReducedMotion(context, ref);

    Color color;
    Color bgColor;
    String defaultLabel;

    switch (status) {
      case BadgeStatus.active:
      case BadgeStatus.ready:
        color = const Color(0xFF15803D);
        bgColor = const Color(0xFFDCFCE7);
        defaultLabel = status == BadgeStatus.active ? 'Active' : 'Ready';
        break;
      case BadgeStatus.paused:
        color = const Color(0xFFB45309);
        bgColor = const Color(0xFFFEF3C7);
        defaultLabel = 'Paused';
        break;
      case BadgeStatus.draft:
        color = const Color(0xFF6B7280);
        bgColor = const Color(0xFFF3F4F6);
        defaultLabel = 'Draft';
        break;
      case BadgeStatus.reauth:
      case BadgeStatus.error:
        color = const Color(0xFFB91C1C);
        bgColor = const Color(0xFFFEE2E2);
        defaultLabel = status == BadgeStatus.reauth ? 'Reauth Required' : 'Failed';
        break;
      case BadgeStatus.connecting:
        color = theme.colorScheme.primary;
        bgColor = theme.colorScheme.primary.withOpacity(0.1);
        defaultLabel = 'Connecting...';
        break;
    }

    final label = customLabel ?? defaultLabel;

    return AnimatedContainer(
      duration: isReduced ? Duration.zero : MotionTokens.contentTransition,
      curve: MotionTokens.easeOutCubic,
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        color: bgColor,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: color.withOpacity(0.2), width: 1),
      ),
      child: FittedBox(
        fit: BoxFit.scaleDown,
        alignment: Alignment.centerLeft,
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            if (showDot) ...[
              AnimatedContainer(
                duration: isReduced ? Duration.zero : MotionTokens.contentTransition,
                width: 7,
                height: 7,
                decoration: BoxDecoration(
                  color: color,
                  shape: BoxShape.circle,
                ),
              ),
              const SizedBox(width: 6),
            ],
            AnimatedDefaultTextStyle(
              duration: isReduced ? Duration.zero : MotionTokens.contentTransition,
              style: theme.textTheme.bodySmall!.copyWith(
                color: color,
                fontWeight: FontWeight.w600,
                fontSize: 12,
              ),
              child: Text(label, maxLines: 1, softWrap: false),
            ),
          ],
        ),
      ),
    );
  }
}
