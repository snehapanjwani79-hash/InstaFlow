import 'package:flutter/material.dart';

/// App logo component strictly using `assets/images/logo-v.png`.
class AppLogo extends StatelessWidget {
  const AppLogo({
    super.key,
    this.height = 36,
    this.width,
    this.heroTag = 'app_logo_hero',
  });

  final double height;
  final double? width;
  final String heroTag;

  @override
  Widget build(BuildContext context) {
    return Hero(
      tag: heroTag,
      child: Image.asset(
        'assets/images/logo-v.png',
        height: height,
        width: width,
        fit: BoxFit.contain,
        errorBuilder: (context, error, stackTrace) {
          // Fallback graceful banner if asset loading is interrupted in mock environments
          return Container(
            height: height,
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
            decoration: BoxDecoration(
              color: Theme.of(context).colorScheme.primary,
              borderRadius: BorderRadius.circular(8),
            ),
            alignment: Alignment.center,
            child: const Text(
              'InstaFlow',
              style: TextStyle(
                color: Colors.white,
                fontWeight: FontWeight.bold,
                fontSize: 16,
              ),
            ),
          );
        },
      ),
    );
  }
}
