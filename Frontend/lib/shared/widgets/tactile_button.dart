import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'motion_tokens.dart';

/// Tactile Button with 90-160ms easeOutCubic compression to 0.98 scale.
class TactileButton extends ConsumerStatefulWidget {
  const TactileButton({
    super.key,
    required this.onPressed,
    required this.child,
    this.style,
    this.isLoading = false,
    this.isFullWidth = false,
    this.height = 48,
    this.backgroundColor,
    this.foregroundColor,
    this.outlined = false,
  });

  final VoidCallback? onPressed;
  final Widget child;
  final ButtonStyle? style;
  final bool isLoading;
  final bool isFullWidth;
  final double height;
  final Color? backgroundColor;
  final Color? foregroundColor;
  final bool outlined;

  @override
  ConsumerState<TactileButton> createState() => _TactileButtonState();
}

class _TactileButtonState extends ConsumerState<TactileButton> with SingleTickerProviderStateMixin {
  late AnimationController _controller;
  late Animation<double> _scaleAnimation;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: MotionTokens.tactileDuration,
    );
    _scaleAnimation = Tween<double>(
      begin: 1.0,
      end: MotionTokens.tactileScale,
    ).animate(CurvedAnimation(
      parent: _controller,
      curve: MotionTokens.easeOutCubic,
    ));
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _handleTapDown(TapDownDetails details) {
    if (widget.onPressed != null && !widget.isLoading) {
      final reduced = MotionTokens.isReducedMotion(context, ref);
      if (!reduced) _controller.forward();
    }
  }

  void _handleTapUp(TapUpDetails details) {
    if (widget.onPressed != null && !widget.isLoading) {
      _controller.reverse();
    }
  }

  void _handleTapCancel() {
    if (widget.onPressed != null && !widget.isLoading) {
      _controller.reverse();
    }
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final bg = widget.backgroundColor ?? (widget.outlined ? Colors.transparent : theme.colorScheme.primary);
    final fg = widget.foregroundColor ?? (widget.outlined ? theme.colorScheme.primary : theme.colorScheme.onPrimary);

    Widget content = widget.isLoading
        ? SizedBox(
            height: 20,
            width: 20,
            child: CircularProgressIndicator(
              strokeWidth: 2.2,
              valueColor: AlwaysStoppedAnimation<Color>(fg),
            ),
          )
        : widget.child;

    Widget buttonWidget = GestureDetector(
      onTapDown: _handleTapDown,
      onTapUp: _handleTapUp,
      onTapCancel: _handleTapCancel,
      onTap: widget.isLoading ? null : widget.onPressed,
      child: AnimatedBuilder(
        animation: _scaleAnimation,
        builder: (context, child) => Transform.scale(
          scale: MotionTokens.isReducedMotion(context, ref) ? 1.0 : _scaleAnimation.value,
          child: child,
        ),
        child: Container(
          height: widget.height,
          decoration: BoxDecoration(
            color: widget.onPressed == null ? theme.disabledColor.withOpacity(0.12) : bg,
            borderRadius: BorderRadius.circular(12),
            border: widget.outlined
                ? Border.all(color: widget.onPressed == null ? theme.disabledColor : fg.withOpacity(0.4), width: 1.5)
                : null,
            boxShadow: (!widget.outlined && widget.onPressed != null)
                ? [
                    BoxShadow(
                      color: bg.withOpacity(0.24),
                      blurRadius: 8,
                      offset: const Offset(0, 3),
                    ),
                  ]
                : null,
          ),
          alignment: Alignment.center,
          padding: const EdgeInsets.symmetric(horizontal: 20),
          child: DefaultTextStyle(
            style: theme.textTheme.labelLarge!.copyWith(
              color: widget.onPressed == null ? theme.disabledColor : fg,
              fontWeight: FontWeight.w600,
              fontSize: 15,
            ),
            child: content,
          ),
        ),
      ),
    );

    if (widget.isFullWidth) {
      return SizedBox(width: double.infinity, child: buttonWidget);
    }
    return buttonWidget;
  }
}
