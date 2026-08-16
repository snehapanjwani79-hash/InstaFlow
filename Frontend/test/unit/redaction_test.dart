import 'package:flutter_test/flutter_test.dart';
import 'package:instaflow/core/logging/redaction.dart';

void main() {
  group('Redaction Security Tests', () {
    test('Bearer tokens are masked in strings', () {
      final input = 'Sending request with header Authorization: Bearer secret_token_12345';
      final masked = Redaction.mask(input);
      expect(masked.contains('secret_token_12345'), isFalse);
      expect(masked, contains('[REDACTED_TOKEN]'));
    });

    test('JWT tokens are masked in strings', () {
      final jwt = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.doNotLogThisSecretSignature';
      final masked = Redaction.mask('User JWT is $jwt');
      expect(masked.contains('doNotLogThisSecretSignature'), isFalse);
      expect(masked, contains('[REDACTED_JWT]'));
    });

    test('Meta access tokens are masked in strings', () {
      final metaToken = 'EAABwzL1234567890abcdefghijklmnopqrstuvwxyz';
      final masked = Redaction.mask('Meta token: $metaToken');
      expect(masked.contains('1234567890abcdef'), isFalse);
      expect(masked, contains('[REDACTED_META_TOKEN]'));
    });

    test('Sensitive headers are redacted in maps', () {
      final headers = {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer test-secret',
        'X-Clerk-Token': 'clerk-jwt-secret',
      };

      final clean = Redaction.sanitizeHeaders(headers);
      expect(clean['Content-Type'], equals('application/json'));
      expect(clean['Authorization'], equals('[REDACTED]'));
      expect(clean['X-Clerk-Token'], equals('[REDACTED]'));
    });
  });
}
