import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Provider for in-app toggle of reduced motion (for testing and manual preference).
final reducedMotionOverrideProvider = StateProvider<bool?>((ref) => null);

/// Authoritative motion tokens adhering to `design/motion-concepts/instaflow-motion-spec.md`.
class MotionTokens {
  MotionTokens._();

  // Timing constants
  static const Duration tactileDuration = Duration(milliseconds: 120);
  static const Duration contentTransition = Duration(milliseconds: 250);
  static const Duration navTransition = Duration(milliseconds: 300);
  static const Duration bottomSheet = Duration(milliseconds: 360);
  static const Duration backdropFade = Duration(milliseconds: 180);
  static const Duration rowStagger = Duration(milliseconds: 35);
  static const Duration rowEntrance = Duration(milliseconds: 220);
  static const Duration filterIndicator = Duration(milliseconds: 200);
  static const Duration successHold = Duration(milliseconds: 600);
  static const Duration successDraw = Duration(milliseconds: 280);
  static const Duration refreshRotation = Duration(milliseconds: 500);
  static const Duration chartDraw = Duration(milliseconds: 600);
  static const Duration fieldGroupExpand = Duration(milliseconds: 280);
  static const Duration inputFocus = Duration(milliseconds: 140);
  static const Duration validationFade = Duration(milliseconds: 180);
  static const Duration reducedMotionCrossfade = Duration(milliseconds: 140);

  // Curves
  static const Curve easeOutCubic = Curves.easeOutCubic;
  static const Curve easeInOutCubic = Curves.easeInOutCubic;
  static const Curve springCurve = Curves.easeOutCubic;

  // Tactile compression
  static const double tactileScale = 0.98;
  static const double maxTravelPx = 12.0;

  /// Check whether reduced motion is active (via MediaQuery or Riverpod override).
  static bool isReducedMotion(BuildContext context, [WidgetRef? ref]) {
    final override = ref?.watch(reducedMotionOverrideProvider);
    if (override != null) return override;
    return MediaQuery.maybeOf(context)?.disableAnimations ?? false;
  }

  /// Get adjusted duration based on reduced motion setting.
  static Duration duration(BuildContext context, Duration normal, [WidgetRef? ref]) {
    return isReducedMotion(context, ref) ? reducedMotionCrossfade : normal;
  }
}
