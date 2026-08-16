import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'motion_tokens.dart';

/// Left-to-right smoothed curve response chart adhering to Motion Spec (600ms reveal).
class MetricChart extends ConsumerStatefulWidget {
  const MetricChart({
    super.key,
    required this.values,
    required this.labels,
    this.height = 140,
    this.lineColor,
    this.fillColor,
  });

  final List<double> values;
  final List<String> labels;
  final double height;
  final Color? lineColor;
  final Color? fillColor;

  @override
  ConsumerState<MetricChart> createState() => _MetricChartState();
}

class _MetricChartState extends ConsumerState<MetricChart> with SingleTickerProviderStateMixin {
  late AnimationController _controller;
  late Animation<double> _animation;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: MotionTokens.chartDraw,
    );
    _animation = CurvedAnimation(
      parent: _controller,
      curve: MotionTokens.easeOutCubic,
    );
    _controller.forward();
  }

  @override
  void didUpdateWidget(MetricChart oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.values != widget.values) {
      _controller.forward(from: 0.0);
    }
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final isReduced = MotionTokens.isReducedMotion(context, ref);
    final theme = Theme.of(context);
    final primaryColor = widget.lineColor ?? theme.colorScheme.primary;

    return Column(
      children: [
        SizedBox(
          height: widget.height,
          width: double.infinity,
          child: AnimatedBuilder(
            animation: _animation,
            builder: (context, child) {
              return CustomPaint(
                painter: _ChartPainter(
                  values: widget.values,
                  progress: isReduced ? 1.0 : _animation.value,
                  lineColor: primaryColor,
                  fillColor: widget.fillColor ?? primaryColor.withOpacity(0.08),
                ),
              );
            },
          ),
        ),
        const SizedBox(height: 8),
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: widget.labels.map((label) {
            return Text(
              label,
              style: theme.textTheme.bodySmall?.copyWith(
                fontSize: 10,
                letterSpacing: 0.5,
                fontWeight: FontWeight.w600,
                color: theme.colorScheme.onSurfaceVariant.withOpacity(0.8),
              ),
            );
          }).toList(),
        ),
      ],
    );
  }
}

class _ChartPainter extends CustomPainter {
  _ChartPainter({
    required this.values,
    required this.progress,
    required this.lineColor,
    required this.fillColor,
  });

  final List<double> values;
  final double progress;
  final Color lineColor;
  final Color fillColor;

  @override
  void paint(Canvas canvas, Size size) {
    if (values.isEmpty) return;

    final maxVal = values.reduce((curr, next) => curr > next ? curr : next);
    final minVal = values.reduce((curr, next) => curr < next ? curr : next);
    final range = (maxVal - minVal) == 0 ? 1.0 : (maxVal - minVal);

    final points = <Offset>[];
    final stepX = size.width / (values.length - 1);

    for (int i = 0; i < values.length; i++) {
      final x = i * stepX;
      final normalizedY = (values[i] - minVal) / range;
      final y = size.height - (normalizedY * (size.height - 24)) - 12;
      points.add(Offset(x, y));
    }

    // Grid baseline
    final gridPaint = Paint()
      ..color = lineColor.withOpacity(0.06)
      ..strokeWidth = 1;
    canvas.drawLine(Offset(0, size.height - 4), Offset(size.width, size.height - 4), gridPaint);

    if (points.length < 2) return;

    // Build smooth bezier curve
    final path = Path();
    path.moveTo(points[0].dx, points[0].dy);

    for (int i = 0; i < points.length - 1; i++) {
      final p0 = points[i];
      final p1 = points[i + 1];
      final midX = (p0.dx + p1.dx) / 2;
      path.cubicTo(midX, p0.dy, midX, p1.dy, p1.dx, p1.dy);
    }

    // Draw clipped progress
    canvas.save();
    canvas.clipRect(Rect.fromLTWH(0, 0, size.width * progress, size.height));

    // Area fill
    final fillPath = Path.from(path)
      ..lineTo(points.last.dx, size.height)
      ..lineTo(points.first.dx, size.height)
      ..close();

    final fillPaint = Paint()
      ..shader = LinearGradient(
        begin: Alignment.topCenter,
        end: Alignment.bottomCenter,
        colors: [
          lineColor.withOpacity(0.18),
          lineColor.withOpacity(0.0),
        ],
      ).createShader(Rect.fromLTWH(0, 0, size.width, size.height))
      ..style = PaintingStyle.fill;

    canvas.drawPath(fillPath, fillPaint);

    // Stroke line
    final linePaint = Paint()
      ..color = lineColor
      ..strokeWidth = 2.5
      ..style = PaintingStyle.stroke
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;

    canvas.drawPath(path, linePaint);

    // Draw end dot
    if (progress > 0.1 && points.isNotEmpty) {
      final lastPoint = points.last;
      final dotPaint = Paint()..color = lineColor;
      final dotBorderPaint = Paint()
        ..color = Colors.white
        ..strokeWidth = 2
        ..style = PaintingStyle.stroke;

      canvas.drawCircle(lastPoint, 5, dotPaint);
      canvas.drawCircle(lastPoint, 5, dotBorderPaint);
    }

    canvas.restore();
  }

  @override
  bool shouldRepaint(covariant _ChartPainter oldDelegate) {
    return oldDelegate.progress != progress ||
        oldDelegate.values != values ||
        oldDelegate.lineColor != lineColor;
  }
}
