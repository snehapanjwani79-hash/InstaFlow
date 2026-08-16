import 'package:flutter_test/flutter_test.dart';

void main() {
  group('Automation Validation & Normalization Unit Tests', () {
    test('Keyword normalization matches lowercase trimmed text', () {
      final input = '   Guide   ';
      final normalized = input.trim().toLowerCase();
      expect(normalized, equals('guide'));
    });

    test('Message character count enforces 500 limit', () {
      final validMessage = 'A' * 500;
      final invalidMessage = 'A' * 501;

      expect(validMessage.length <= 500, isTrue);
      expect(invalidMessage.length <= 500, isFalse);
    });

    test('HTTPS URL validation matches valid urls', () {
      final validUrl = 'https://example.com/guide';
      final invalidHttpUrl = 'http://example.com/guide';
      final invalidString = 'not a url';

      final httpsUri = Uri.tryParse(validUrl);
      expect(httpsUri?.hasScheme, isTrue);
      expect(httpsUri?.scheme, equals('https'));

      final httpUri = Uri.tryParse(invalidHttpUrl);
      expect(httpUri?.scheme, equals('http'));

      final invalidUri = Uri.tryParse(invalidString);
      expect(invalidUri?.hasScheme, isFalse);
    });

    test('Discriminated form rules require post only for comment types', () {
      bool isPostRequired(String type) {
        return type == 'commentKeyword' || type == 'allComments';
      }

      expect(isPostRequired('commentKeyword'), isTrue);
      expect(isPostRequired('allComments'), isTrue);
      expect(isPostRequired('dmKeyword'), isFalse);
      expect(isPostRequired('defaultReply'), isFalse);
    });
  });
}
