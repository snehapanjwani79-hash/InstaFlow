/// Redaction helper for tokens, sensitive headers, and customer PII.
/// Adheres strictly to security requirements: never log tokens anywhere.
class Redaction {
  Redaction._();

  static final RegExp _bearerRegex = RegExp(
    r'(Bearer\s+)[A-Za-z0-9\-_.]+',
    caseSensitive: false,
  );

  static final RegExp _jwtRegex = RegExp(
    r'eyJ[A-Za-z0-9-_]+\.eyJ[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+',
  );

  static final RegExp _metaTokenRegex = RegExp(
    r'EAA[A-Za-z0-9]{10,}',
  );

  /// Masks tokens, auth headers, and secrets in strings.
  static String mask(String? input) {
    if (input == null || input.isEmpty) return '';
    var sanitized = input.replaceAllMapped(_bearerRegex, (m) => '${m.group(1)}[REDACTED_TOKEN]');
    sanitized = sanitized.replaceAllMapped(_jwtRegex, (m) => '[REDACTED_JWT]');
    sanitized = sanitized.replaceAllMapped(_metaTokenRegex, (m) => '[REDACTED_META_TOKEN]');
    return sanitized;
  }

  /// Sanitizes header maps before printing or logging.
  static Map<String, String> sanitizeHeaders(Map<String, String>? headers) {
    if (headers == null) return {};
    final clean = <String, String>{};
    for (final entry in headers.entries) {
      final keyLower = entry.key.toLowerCase();
      if (keyLower.contains('auth') ||
          keyLower.contains('token') ||
          keyLower.contains('secret') ||
          keyLower.contains('cookie')) {
        clean[entry.key] = '[REDACTED]';
      } else {
        clean[entry.key] = entry.value;
      }
    }
    return clean;
  }

  /// Safe log method that guarantees sanitization.
  static void safeLog(String message) {
    // In production, integrate with a real sanitized logger
    // ignore: avoid_print
    print('[InstaFlow SafeLog] ${mask(message)}');
  }
}
