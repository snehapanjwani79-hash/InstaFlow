import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

enum ActivityStatus {
  success,
  noMatch,
  failed,
  cooldown,
}

/// Activity log tile with 6px slide-in and status icon indicator.
class ActivityTile extends ConsumerWidget {
  const ActivityTile({
    super.key,
    required this.title,
    required this.subtitle,
    required this.time,
    required this.status,
    this.onRetry,
  });

  final String title;
  final String subtitle;
  final String time;
  final ActivityStatus status;
  final VoidCallback? onRetry;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);
    final isDark = theme.brightness == Brightness.dark;

    Widget iconWidget;
    switch (status) {
      case ActivityStatus.success:
        iconWidget = Container(
          width: 28,
          height: 28,
          decoration: BoxDecoration(
            color: const Color(0xFFDCFCE7),
            shape: BoxShape.circle,
            border: Border.all(color: const Color(0xFF15803D).withOpacity(0.2)),
          ),
          child: const Icon(Icons.check_rounded, color: Color(0xFF15803D), size: 16),
        );
        break;
      case ActivityStatus.noMatch:
        iconWidget = Container(
          width: 28,
          height: 28,
          decoration: BoxDecoration(
            color: isDark ? const Color(0xFF38353B) : const Color(0xFFF3F4F6),
            shape: BoxShape.circle,
          ),
          child: Icon(Icons.remove_rounded, color: theme.colorScheme.onSurfaceVariant, size: 16),
        );
        break;
      case ActivityStatus.failed:
        iconWidget = Container(
          width: 28,
          height: 28,
          decoration: BoxDecoration(
            color: const Color(0xFFFEE2E2),
            shape: BoxShape.circle,
            border: Border.all(color: const Color(0xFFB91C1C).withOpacity(0.2)),
          ),
          child: const Icon(Icons.priority_high_rounded, color: Color(0xFFB91C1C), size: 16),
        );
        break;
      case ActivityStatus.cooldown:
        iconWidget = Container(
          width: 28,
          height: 28,
          decoration: BoxDecoration(
            color: const Color(0xFFFEF3C7),
            shape: BoxShape.circle,
          ),
          child: const Icon(Icons.access_time_rounded, color: Color(0xFFB45309), size: 16),
        );
        break;
    }

    return Container(
      margin: const EdgeInsets.only(bottom: 8),
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
      decoration: BoxDecoration(
        color: isDark ? const Color(0xFF242226) : Colors.white,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(
          color: isDark ? const Color(0xFF38353B) : const Color(0xFFEDE8E9),
        ),
      ),
      child: Row(
        children: [
          iconWidget,
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: theme.textTheme.bodyMedium?.copyWith(
                    fontWeight: FontWeight.w600,
                  ),
                ),
                const SizedBox(height: 2),
                Text(
                  subtitle,
                  style: theme.textTheme.bodySmall?.copyWith(
                    color: theme.colorScheme.onSurfaceVariant,
                    fontSize: 12,
                  ),
                ),
              ],
            ),
          ),
          Column(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              Text(
                time,
                style: theme.textTheme.bodySmall?.copyWith(
                  color: theme.colorScheme.onSurfaceVariant.withOpacity(0.8),
                  fontSize: 11,
                ),
              ),
              if (status == ActivityStatus.failed && onRetry != null) ...[
                const SizedBox(height: 4),
                InkWell(
                  onTap: onRetry,
                  borderRadius: BorderRadius.circular(4),
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                    decoration: BoxDecoration(
                      color: const Color(0xFFFEE2E2),
                      borderRadius: BorderRadius.circular(6),
                      border: Border.all(color: const Color(0xFFB91C1C).withOpacity(0.3)),
                    ),
                    child: const Text(
                      'Retry',
                      style: TextStyle(
                        color: Color(0xFFB91C1C),
                        fontSize: 11,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ),
                ),
              ],
            ],
          ),
        ],
      ),
    );
  }
}
