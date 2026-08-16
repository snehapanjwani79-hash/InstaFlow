import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../shared/widgets/motion_tokens.dart';
import '../api/api_error.dart';

/// Reusable async wrapper that handles Riverpod AsyncValue rendering
/// with consistent loading skeleton, error banner, and smooth transitions.
class AsyncView<T> extends StatelessWidget {
  const AsyncView({
    super.key,
    required this.value,
    required this.data,
    this.loading,
    this.error,
    this.onRetry,
  });

  final AsyncValue<T> value;
  final Widget Function(T data) data;
  final Widget Function()? loading;
  final Widget Function(Object error, StackTrace? stackTrace)? error;
  final VoidCallback? onRetry;

  @override
  Widget build(BuildContext context) {
    return AnimatedSwitcher(
      duration: MotionTokens.contentTransition,
      switchInCurve: MotionTokens.easeOutCubic,
      switchOutCurve: MotionTokens.easeOutCubic,
      child: value.when(
        data: (val) => KeyedSubtree(
          key: const ValueKey('async_data'),
          child: data(val),
        ),
        loading: () => KeyedSubtree(
          key: const ValueKey('async_loading'),
          child: loading != null ? loading!() : const Center(child: CircularProgressIndicator()),
        ),
        error: (err, st) => KeyedSubtree(
          key: const ValueKey('async_error'),
          child: error != null ? error!(err, st) : _defaultErrorWidget(context, err),
        ),
      ),
    );
  }

  Widget _defaultErrorWidget(BuildContext context, Object err) {
    final errorMessage = err is ApiError ? err.message : err.toString();
    final theme = Theme.of(context);

    return Center(
      child: Padding(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: theme.colorScheme.errorContainer.withOpacity(0.4),
                shape: BoxShape.circle,
              ),
              child: Icon(
                Icons.error_outline_rounded,
                size: 36,
                color: theme.colorScheme.error,
              ),
            ),
            const SizedBox(height: 16),
            Text(
              'Something went wrong',
              style: theme.textTheme.titleMedium?.copyWith(
                fontWeight: FontWeight.w600,
              ),
            ),
            const SizedBox(height: 8),
            Text(
              errorMessage,
              textAlign: TextAlign.center,
              style: theme.textTheme.bodyMedium?.copyWith(
                color: theme.colorScheme.onSurfaceVariant,
              ),
            ),
            if (onRetry != null) ...[
              const SizedBox(height: 20),
              ElevatedButton.icon(
                onPressed: onRetry,
                icon: const Icon(Icons.refresh_rounded, size: 18),
                label: const Text('Try Again'),
              ),
            ],
          ],
        ),
      ),
    );
  }
}
