import 'package:flutter_test/flutter_test.dart';
import 'package:instaflow/core/api/api_error.dart';

void main() {
  group('ApiError Unit Tests', () {
    test('Offline error constructor sets networkOffline code', () {
      final error = ApiError.offline();
      expect(error.isOffline, isTrue);
      expect(error.code, equals(ApiErrorCode.networkOffline));
      expect(error.statusCode, equals(0));
    });

    test('Unauthorized error constructor sets 401 code', () {
      final error = ApiError.unauthorized();
      expect(error.isUnauthorized, isTrue);
      expect(error.statusCode, equals(401));
    });

    test('ReauthRequired constructor populates account username in message', () {
      final error = ApiError.reauthRequired(accountUsername: 'maya.archive');
      expect(error.isReauthRequired, isTrue);
      expect(error.message, contains('@maya.archive'));
      expect(error.statusCode, equals(403));
    });

    test('DuplicateKeyword constructor populates conflict details', () {
      final error = ApiError.duplicateKeyword(keyword: 'guide');
      expect(error.isDuplicateKeyword, isTrue);
      expect(error.statusCode, equals(409));
      expect(error.details['keyword'], equals('guide'));
    });

    test('ConflictAllComments constructor sets conflict error', () {
      final error = ApiError.conflictAllComments(postId: 'post_01_tour_reel');
      expect(error.isConflictAllComments, isTrue);
      expect(error.statusCode, equals(409));
    });

    test('fromStatusCode maps HTTP codes correctly', () {
      expect(ApiError.fromStatusCode(401).isUnauthorized, isTrue);
      expect(ApiError.fromStatusCode(404).code, equals(ApiErrorCode.notFound));
      expect(ApiError.fromStatusCode(500).code, equals(ApiErrorCode.serverError));
    });
  });
}
