import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../core/api/api_client.dart';
import '../../core/api/api_error.dart';
import 'automation_models.dart';

final automationApiProvider = Provider<AutomationApi>((ref) {
  return AutomationApi(client: ref.watch(apiClientProvider));
});

class AutomationApi {
  AutomationApi({required this.client});

  final ApiClient client;

  Future<List<AutomationModel>> listAutomations(
      {String? accountId,
      AutomationStatus? status,
      AutomationTriggerType? triggerType}) async {
    final response = await client.get<List<AutomationModel>>(
      '/automations',
      query: {
        if (accountId != null) 'accountId': accountId,
        if (status != null) 'status': status.name.toUpperCase(),
        if (triggerType != null &&
            triggerType != AutomationTriggerType.defaultReply)
          'triggerType': _triggerValue(triggerType),
      },
      decode: (data) {
        final rows = data is Map ? data['automations'] : null;
        if (rows is! List) return const <AutomationModel>[];
        return rows
            .whereType<Map>()
            .map((row) =>
                AutomationModel.fromApi(Map<String, dynamic>.from(row)))
            .toList(growable: false);
      },
    );
    return response.data;
  }

  Future<AutomationModel> getAutomation(String id) async {
    final response =
        await client.get<AutomationModel>('/automations/$id', decode: (data) {
      final value = data is Map ? data['automation'] : null;
      if (value is! Map)
        throw const ApiError(
            code: ApiErrorCode.invalidResponse,
            message: 'The server returned an invalid automation.');
      return AutomationModel.fromApi(Map<String, dynamic>.from(value));
    });
    return response.data;
  }

  Future<AutomationModel> createAutomation(
      {required String accountId,
      required AutomationTriggerType triggerType,
      required String replyMessage,
      String? keyword,
      String? postId,
      String? targetUrl,
      bool isActive = true}) async {
    if (triggerType == AutomationTriggerType.defaultReply)
      throw const ApiError(
          code: ApiErrorCode.validationError,
          message: 'Default Reply uses its dedicated account configuration.');
    final response = await client.post<AutomationModel>('/automations',
        body: {
          'instagramAccountId': accountId,
          'triggerType': _triggerValue(triggerType),
          'replyMessage': replyMessage,
          'linkUrl': _optionalLink(targetUrl),
          'status': isActive ? 'ACTIVE' : 'PAUSED',
          if (triggerType != AutomationTriggerType.dmKeyword) 'postId': postId,
          if (triggerType == AutomationTriggerType.commentKeyword ||
              triggerType == AutomationTriggerType.dmKeyword)
            'keyword': keyword,
        },
        decode: _decodeAutomation);
    return response.data;
  }

  Future<AutomationModel> updateAutomation(AutomationModel model) async {
    final body = <String, dynamic>{
      'postId': model.postId,
      'replyMessage': model.replyMessage,
      'linkUrl': _optionalLink(model.targetUrl)
    };
    if (model.triggerType == AutomationTriggerType.commentKeyword ||
        model.triggerType == AutomationTriggerType.dmKeyword)
      body['keyword'] = model.keyword;
    final response = await client.patch<AutomationModel>(
        '/automations/${model.id}',
        body: body,
        decode: _decodeAutomation);
    return response.data;
  }

  Future<AutomationModel> toggleStatus(String id, bool makeActive) async {
    final response = await client.post<AutomationModel>(
        '/automations/$id/${makeActive ? 'activate' : 'pause'}',
        decode: _decodeAutomation);
    return response.data;
  }

  Future<void> archiveAutomation(String id) async {
    await client.delete<Map<String, dynamic>>('/automations/$id',
        decode: (data) =>
            data is Map ? Map<String, dynamic>.from(data) : const {});
  }

  Future<AutomationAnalyticsModel> getAnalytics(String id,
      {bool last30Days = false}) async {
    final response = await client.get<AutomationAnalyticsModel>(
        '/analytics/automations/$id',
        query: {'range': last30Days ? 'last30Days' : 'last7Days'},
        decode: (data) => data is Map
            ? AutomationAnalyticsModel.fromApi(Map<String, dynamic>.from(data))
            : throw const ApiError(
                code: ApiErrorCode.invalidResponse,
                message: 'The server returned invalid automation analytics.'));
    return response.data;
  }

  Future<DefaultReplyModel> getDefaultReply(String accountId) async {
    final response = await client.get<DefaultReplyModel>(
        '/instagram/accounts/$accountId/default-reply',
        decode: (data) => _decodeDefaultReply(data, accountId));
    return response.data;
  }

  Future<DefaultReplyModel> saveDefaultReply(
      {required String accountId,
      required bool enabled,
      required String replyMessage,
      String? linkUrl,
      int cooldownSeconds = 86400}) async {
    final response = await client.put<DefaultReplyModel>(
        '/instagram/accounts/$accountId/default-reply',
        body: {
          'enabled': enabled,
          'replyMessage': replyMessage,
          'linkUrl': _optionalLink(linkUrl),
          'cooldownSeconds': cooldownSeconds
        },
        decode: (data) => _decodeDefaultReply(data, accountId));
    return response.data;
  }

  AutomationModel _decodeAutomation(dynamic data) {
    final value = data is Map ? data['automation'] : null;
    if (value is! Map)
      throw const ApiError(
          code: ApiErrorCode.invalidResponse,
          message: 'The server returned an invalid automation.');
    return AutomationModel.fromApi(Map<String, dynamic>.from(value));
  }

  DefaultReplyModel _decodeDefaultReply(dynamic data, String accountId) {
    final value = data is Map ? data['defaultReply'] : null;
    if (value is! Map)
      throw const ApiError(
          code: ApiErrorCode.invalidResponse,
          message: 'The server returned an invalid Default Reply.');
    return DefaultReplyModel.fromApi(
        Map<String, dynamic>.from(value), accountId);
  }

  String _triggerValue(AutomationTriggerType type) {
    switch (type) {
      case AutomationTriggerType.commentKeyword:
        return 'COMMENT_KEYWORD';
      case AutomationTriggerType.dmKeyword:
        return 'DM_KEYWORD';
      case AutomationTriggerType.allComments:
        return 'ALL_COMMENTS';
      case AutomationTriggerType.defaultReply:
        return 'DEFAULT_REPLY';
    }
  }

  String? _optionalLink(String? value) {
    final trimmed = value?.trim() ?? '';
    return trimmed.isEmpty ? null : trimmed;
  }
}
