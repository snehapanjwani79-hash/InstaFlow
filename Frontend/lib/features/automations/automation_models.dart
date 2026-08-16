import 'package:flutter/foundation.dart';

enum AutomationTriggerType {
  commentKeyword,
  dmKeyword,
  allComments,
  defaultReply,
}

enum AutomationStatus {
  active,
  paused,
  draft,
  archived,
}

@immutable
class AutomationModel {
  const AutomationModel({
    required this.id,
    required this.accountId,
    required this.accountUsername,
    required this.triggerType,
    required this.status,
    required this.replyMessage,
    this.keyword,
    this.postId,
    this.postTitle,
    this.postThumbnailUrl,
    this.targetUrl,
    this.sentCount = 0,
    this.failedCount = 0,
    this.noMatchCount = 0,
    this.cooldownMinutes = 1440, // 24 hours default
    this.cooldownActiveCount = 0,
    required this.createdAt,
    required this.updatedAt,
  });

  final String id;
  final String accountId;
  final String accountUsername;
  final AutomationTriggerType triggerType;
  final AutomationStatus status;
  final String replyMessage;
  final String? keyword;
  final String? postId;
  final String? postTitle;
  final String? postThumbnailUrl;
  final String? targetUrl;
  final int sentCount;
  final int failedCount;
  final int noMatchCount;
  final int cooldownMinutes;
  final int cooldownActiveCount;
  final DateTime createdAt;
  final DateTime updatedAt;

  bool get isActive => status == AutomationStatus.active;
  bool get isPaused => status == AutomationStatus.paused;
  bool get appliesToAllPosts => postId == null;

  factory AutomationModel.fromApi(Map<String, dynamic> json) {
    final rawTrigger = json['triggerType']?.toString().toUpperCase();
    final rawStatus = json['status']?.toString().toUpperCase();
    return AutomationModel(
      id: json['id']?.toString() ?? '',
      accountId: json['instagramAccountId']?.toString() ?? '',
      accountUsername: json['accountUsername']?.toString() ?? '',
      triggerType: switch (rawTrigger) {
        'DM_KEYWORD' => AutomationTriggerType.dmKeyword,
        'ALL_COMMENTS' => AutomationTriggerType.allComments,
        _ => AutomationTriggerType.commentKeyword,
      },
      status: switch (rawStatus) {
        'PAUSED' => AutomationStatus.paused,
        'ARCHIVED' => AutomationStatus.archived,
        _ => AutomationStatus.active,
      },
      replyMessage: json['replyMessage']?.toString() ?? '',
      keyword: json['keyword']?.toString(),
      postId: json['postId']?.toString(),
      targetUrl: json['linkUrl']?.toString(),
      sentCount: (json['executionCount'] as num?)?.toInt() ?? 0,
      createdAt: DateTime.tryParse(json['createdAt']?.toString() ?? '') ??
          DateTime.fromMillisecondsSinceEpoch(0),
      updatedAt: DateTime.tryParse(json['updatedAt']?.toString() ?? '') ??
          DateTime.fromMillisecondsSinceEpoch(0),
    );
  }

  String get typeDisplayName {
    switch (triggerType) {
      case AutomationTriggerType.commentKeyword:
        return 'Comment Keyword';
      case AutomationTriggerType.dmKeyword:
        return 'DM Keyword';
      case AutomationTriggerType.allComments:
        return 'All Comments';
      case AutomationTriggerType.defaultReply:
        return 'Default Reply';
    }
  }

  AutomationModel copyWith({
    String? id,
    String? accountId,
    String? accountUsername,
    AutomationTriggerType? triggerType,
    AutomationStatus? status,
    String? replyMessage,
    String? keyword,
    String? postId,
    bool clearPostId = false,
    String? postTitle,
    String? postThumbnailUrl,
    String? targetUrl,
    int? sentCount,
    int? failedCount,
    int? noMatchCount,
    int? cooldownMinutes,
    int? cooldownActiveCount,
    DateTime? createdAt,
    DateTime? updatedAt,
  }) {
    return AutomationModel(
      id: id ?? this.id,
      accountId: accountId ?? this.accountId,
      accountUsername: accountUsername ?? this.accountUsername,
      triggerType: triggerType ?? this.triggerType,
      status: status ?? this.status,
      replyMessage: replyMessage ?? this.replyMessage,
      keyword: keyword ?? this.keyword,
      postId: clearPostId ? postId : postId ?? this.postId,
      postTitle: postTitle ?? this.postTitle,
      postThumbnailUrl: postThumbnailUrl ?? this.postThumbnailUrl,
      targetUrl: targetUrl ?? this.targetUrl,
      sentCount: sentCount ?? this.sentCount,
      failedCount: failedCount ?? this.failedCount,
      noMatchCount: noMatchCount ?? this.noMatchCount,
      cooldownMinutes: cooldownMinutes ?? this.cooldownMinutes,
      cooldownActiveCount: cooldownActiveCount ?? this.cooldownActiveCount,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
    );
  }
}

@immutable
class AutomationAnalyticsModel {
  const AutomationAnalyticsModel({
    required this.sentCount,
    required this.failedCount,
    required this.noMatchCount,
    required this.cooldownCount,
    required this.totalEvents,
    required this.chartValues,
    required this.chartLabels,
  });

  final int sentCount;
  final int failedCount;
  final int noMatchCount;
  final int cooldownCount;
  final int totalEvents;
  final List<double> chartValues;
  final List<String> chartLabels;

  factory AutomationAnalyticsModel.fromApi(Map<String, dynamic> json) {
    return AutomationAnalyticsModel(
      sentCount: (json['sentCount'] as num?)?.toInt() ?? 0,
      failedCount: (json['failedCount'] as num?)?.toInt() ?? 0,
      noMatchCount: (json['noMatchCount'] as num?)?.toInt() ?? 0,
      cooldownCount: (json['cooldownActiveCount'] as num?)?.toInt() ?? 0,
      totalEvents: (json['totalEvents'] as num?)?.toInt() ?? 0,
      chartValues: (json['chartValues'] is List)
          ? (json['chartValues'] as List)
              .map((value) => (value as num).toDouble())
              .toList(growable: false)
          : const [],
      chartLabels: (json['chartLabels'] is List)
          ? (json['chartLabels'] as List)
              .map((value) => value.toString())
              .toList(growable: false)
          : const [],
    );
  }
}

@immutable
class DefaultReplyModel {
  const DefaultReplyModel({
    required this.id,
    required this.accountId,
    required this.enabled,
    required this.replyMessage,
    this.linkUrl,
    required this.cooldownSeconds,
  });

  final String id;
  final String accountId;
  final bool enabled;
  final String replyMessage;
  final String? linkUrl;
  final int cooldownSeconds;

  factory DefaultReplyModel.fromApi(
      Map<String, dynamic> json, String accountId) {
    return DefaultReplyModel(
      id: json['id']?.toString() ?? 'default-reply-$accountId',
      accountId: accountId,
      enabled: json['enabled'] == true,
      replyMessage: json['replyMessage']?.toString() ?? '',
      linkUrl: json['linkUrl']?.toString(),
      cooldownSeconds: (json['cooldownSeconds'] as num?)?.toInt() ?? 86400,
    );
  }
}
