enum ApiErrorCode {
  unauthorized,
  forbidden,
  notFound,
  validationError,
  conflict,
  duplicateKeyword,
  conflictAllComments,
  reauthRequired,
  rateLimited,
  networkOffline,
  timeout,
  invalidResponse,
  serverError,
  unknown,
}

class ApiError implements Exception {
  const ApiError({
    required this.code,
    required this.message,
    this.statusCode,
    this.details,
    this.requestId,
    this.fieldErrors = const {},
  });

  final ApiErrorCode code;
  final String message;
  final int? statusCode;
  final dynamic details;
  final String? requestId;
  final Map<String, String> fieldErrors;

  bool get isOffline => code == ApiErrorCode.networkOffline;
  bool get isReauthRequired => code == ApiErrorCode.reauthRequired;
  bool get isDuplicateKeyword => code == ApiErrorCode.duplicateKeyword;
  bool get isConflictAllComments => code == ApiErrorCode.conflictAllComments;
  bool get isConflict => code == ApiErrorCode.conflict || isDuplicateKeyword || isConflictAllComments;
  bool get isUnauthorized => code == ApiErrorCode.unauthorized;

  factory ApiError.offline([String message = "Can't reach the InstaFlow server. Check the backend connection."]) {
    return ApiError(code: ApiErrorCode.networkOffline, message: message, statusCode: 0);
  }

  factory ApiError.timeout([String message = 'The request timed out. Please try again.']) {
    return ApiError(code: ApiErrorCode.timeout, message: message, statusCode: 408);
  }

  factory ApiError.unauthorized([String message = 'Session expired. Please sign in again.']) {
    return ApiError(code: ApiErrorCode.unauthorized, message: message, statusCode: 401);
  }

  factory ApiError.reauthRequired({
    String accountUsername = '',
    String message = 'Instagram connection expired. Please reconnect your account.',
  }) {
    return ApiError(
      code: ApiErrorCode.reauthRequired,
      message: accountUsername.isNotEmpty ? 'Reconnect @$accountUsername to continue running automations.' : message,
      statusCode: 403,
      details: {'account': accountUsername},
    );
  }

  factory ApiError.duplicateKeyword({
    required String keyword,
    String? existingRuleId,
    String? existingRuleTitle,
  }) {
    return ApiError(
      code: ApiErrorCode.duplicateKeyword,
      message: 'A similar "$keyword" rule already exists.',
      statusCode: 409,
      details: {
        'keyword': keyword,
        'existingRuleId': existingRuleId ?? 'rule-existing-01',
        'existingRuleTitle': existingRuleTitle ?? 'Existing Keyword Rule',
      },
    );
  }

  factory ApiError.conflictAllComments({required String postId, String? postTitle}) {
    return ApiError(
      code: ApiErrorCode.conflictAllComments,
      message: 'An active "All Comments" automation is already running on this post.',
      statusCode: 409,
      details: {'postId': postId, 'postTitle': postTitle ?? 'Studio tour reel'},
    );
  }

  factory ApiError.validation(Map<String, String> errors, [String message = 'Please check the highlighted fields.']) {
    return ApiError(code: ApiErrorCode.validationError, message: message, statusCode: 422, fieldErrors: errors);
  }

  factory ApiError.fromStatusCode(int statusCode, [String? rawBody]) {
    return ApiError.fromResponse(statusCode, null, rawBody: rawBody);
  }

  factory ApiError.fromResponse(int statusCode, dynamic body, {String? rawBody}) {
    final envelope = body is Map ? body['error'] : null;
    final error = envelope is Map ? envelope : const <String, dynamic>{};
    final backendCode = error['code']?.toString();
    final message = error['message']?.toString();
    final details = error['details'];
    final requestId = error['requestId']?.toString();
    final fieldErrors = _fieldErrors(details);

    ApiErrorCode code;
    switch (backendCode) {
      case 'UNAUTHORIZED':
      case 'AUTHENTICATION_REQUIRED':
      case 'INVALID_SESSION':
        code = ApiErrorCode.unauthorized;
      case 'FORBIDDEN':
        code = ApiErrorCode.forbidden;
      case 'RESOURCE_NOT_FOUND':
        code = ApiErrorCode.notFound;
      case 'REAUTH_REQUIRED':
      case 'META_REAUTH_REQUIRED':
        code = ApiErrorCode.reauthRequired;
      case 'AUTOMATION_CONFLICT':
        code = ApiErrorCode.conflict;
      case 'DUPLICATE_RESOURCE':
        code = ApiErrorCode.duplicateKeyword;
      case 'RATE_LIMITED':
        code = ApiErrorCode.rateLimited;
      case 'VALIDATION_ERROR':
      case 'BAD_REQUEST':
      case 'VALIDATION_FAILED':
        code = ApiErrorCode.validationError;
      default:
        code = _codeFromStatus(statusCode);
    }

    return ApiError(
      code: code,
      message: message ?? _safeStatusMessage(statusCode),
      statusCode: statusCode,
      details: details,
      requestId: requestId,
      fieldErrors: fieldErrors,
    );
  }

  static Map<String, String> _fieldErrors(dynamic details) {
    if (details is! List) return const {};
    final errors = <String, String>{};
    for (final item in details) {
      if (item is Map && item['path'] is List && item['message'] != null) {
        errors[(item['path'] as List).join('.')] = item['message'].toString();
      }
    }
    return errors;
  }

  static ApiErrorCode _codeFromStatus(int statusCode) {
    switch (statusCode) {
      case 401:
        return ApiErrorCode.unauthorized;
      case 403:
        return ApiErrorCode.forbidden;
      case 404:
        return ApiErrorCode.notFound;
      case 409:
        return ApiErrorCode.conflict;
      case 422:
        return ApiErrorCode.validationError;
      case 429:
        return ApiErrorCode.rateLimited;
      default:
        return statusCode >= 500 ? ApiErrorCode.serverError : ApiErrorCode.unknown;
    }
  }

  static String _safeStatusMessage(int statusCode) {
    switch (statusCode) {
      case 400:
        return 'Invalid request data.';
      case 401:
        return 'Session expired. Please sign in again.';
      case 403:
        return 'Access denied or permission required.';
      case 404:
        return 'Requested resource not found.';
      case 409:
        return 'The request conflicts with the current resource state.';
      case 429:
        return 'Too many requests. Please try again later.';
      case 500:
      case 502:
      case 503:
        return 'Server temporarily unavailable.';
      default:
        return 'Unexpected request failure.';
    }
  }

  @override
  String toString() => 'ApiError($code, $message, status: $statusCode)';
}
