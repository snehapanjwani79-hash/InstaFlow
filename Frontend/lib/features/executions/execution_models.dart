import 'package:flutter/foundation.dart';

@immutable
class ExecutionLogModel {
  const ExecutionLogModel({
    required this.id,
    required this.status,
    required this.startedAt,
    this.completedAt,
    this.automationRuleId,
    this.automationTriggerType,
    this.eventType,
    this.mediaId,
    this.commentId,
    this.errorCode,
    this.errorMessage,
  });

  final String id;
  final String status;
  final DateTime startedAt;
  final DateTime? completedAt;
  final String? automationRuleId;
  final String? automationTriggerType;
  final String? eventType;
  final String? mediaId;
  final String? commentId;
  final String? errorCode;
  final String? errorMessage;

  factory ExecutionLogModel.fromApi(Map<String, dynamic> json) {
    return ExecutionLogModel(
      id: json['id']?.toString() ?? '',
      status: json['status']?.toString() ?? 'UNKNOWN',
      startedAt: DateTime.tryParse(json['startedAt']?.toString() ?? '') ??
          DateTime.fromMillisecondsSinceEpoch(0),
      completedAt: DateTime.tryParse(json['completedAt']?.toString() ?? ''),
      automationRuleId: json['automationRuleId']?.toString(),
      automationTriggerType: json['automationTriggerType']?.toString(),
      eventType: json['eventType']?.toString(),
      mediaId: json['mediaId']?.toString(),
      commentId: json['commentId']?.toString(),
      errorCode: json['errorCode']?.toString(),
      errorMessage: json['errorMessage']?.toString(),
    );
  }

  String get displayStatus {
    switch (status) {
      case 'SENT':
        return 'Sent';
      case 'FAILED':
        return 'Failed';
      case 'NO_RULE_MATCH':
        return 'No rule match';
      case 'SKIPPED_COOLDOWN':
        return 'Cooldown skipped';
      case 'SKIPPED_POLICY':
        return 'Skipped';
      default:
        return status;
    }
  }
}
