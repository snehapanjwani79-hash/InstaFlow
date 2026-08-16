import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'motion_tokens.dart';

/// Tactile Card that compresses to 0.98 scale on tap and provides smooth interaction feedback.
class TactileCard extends ConsumerStatefulWidget {
  const TactileCard({
    super.key,
    required this.child,
    this.onTap,
    this.padding,
    this.margin,
    this.backgroundColor,
    this.borderColor,
    this.borderRadius = 16,
    this.elevation = 0,
    this.isSelected = false,
  });

  final Widget child;
  final VoidCallback? onTap;
  final EdgeInsetsGeometry? padding;
  final EdgeInsetsGeometry? margin;
  final Color? backgroundColor;
  final Color? borderColor;
  final double borderRadius;
  final double elevation;
  final bool isSelected;

  @override
  ConsumerState<TactileCard> createState() => _TactileCardState();
}

class _TactileCardState extends ConsumerState<TactileCard> with SingleTickerProviderStateMixin {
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
    if (widget.onTap != null) {
      if (!MotionTokens.isReducedMotion(context, ref)) {
        _controller.forward();
      }
    }
  }

  void _handleTapUp(TapUpDetails details) {
    if (widget.onTap != null) {
      _controller.reverse();
    }
  }

  void _handleTapCancel() {
    if (widget.onTap != null) {
      _controller.reverse();
    }
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final isDark = theme.brightness == Brightness.dark;

    final defaultBg = isDark ? const Color(0xFF242226) : Colors.white;
    final defaultBorder = widget.isSelected
        ? theme.colorScheme.primary
        : (isDark ? const Color(0xFF38353B) : const Color(0xFFEBE6E7));

    return Padding(
      padding: widget.margin ?? EdgeInsets.zero,
      child: GestureDetector(
        onTapDown: _handleTapDown,
        onTapUp: _handleTapUp,
        onTapCancel: _handleTapCancel,
        onTap: widget.onTap,
        child: AnimatedBuilder(
          animation: _scaleAnimation,
          builder: (context, child) => Transform.scale(
            scale: MotionTokens.isReducedMotion(context, ref) ? 1.0 : _scaleAnimation.value,
            child: child,
          ),
          child: AnimatedContainer(
            duration: MotionTokens.contentTransition,
            curve: MotionTokens.easeOutCubic,
            padding: widget.padding ?? const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: widget.backgroundColor ?? defaultBg,
              borderRadius: BorderRadius.circular(widget.borderRadius),
              border: Border.all(
                color: widget.borderColor ?? defaultBorder,
                width: widget.isSelected ? 2.0 : 1.0,
              ),
              boxShadow: widget.elevation > 0
                  ? [
                      BoxShadow(
                        color: Colors.black.withOpacity(0.04),
                        blurRadius: 10,
                        offset: const Offset(0, 4),
                      ),
                    ]
                  : null,
            ),
            child: widget.child,
          ),
        ),
      ),
    );
  }
}
