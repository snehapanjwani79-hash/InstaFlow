import 'package:flutter/foundation.dart';

enum DashboardDateRange { last7Days, last30Days }

@immutable
class DashboardSummaryModel {
  const DashboardSummaryModel({
    required this.responsesSent,
    required this.growthPercentage,
    required this.totalEvents,
    required this.noMatchCount,
    required this.failedCount,
    required this.totalAutomations,
    required this.activeAutomations,
    required this.pausedAutomations,
    required this.chartValues,
    required this.chartLabels,
    required this.automationRowSummaries,
  });

  final int responsesSent;
  final String growthPercentage;
  final int totalEvents;
  final int noMatchCount;
  final int failedCount;
  final int totalAutomations;
  final int activeAutomations;
  final int pausedAutomations;
  final List<double> chartValues;
  final List<String> chartLabels;
  final List<DashboardAutomationRow> automationRowSummaries;

  factory DashboardSummaryModel.fromApi(Map<String, dynamic> json) {
    final rows = json['automationRowSummaries'];
    return DashboardSummaryModel(
      responsesSent: (json['responsesSent'] as num?)?.toInt() ?? 0,
      growthPercentage:
          json['growthPercentage']?.toString() ?? '0% vs previous period',
      totalEvents: (json['totalEvents'] as num?)?.toInt() ?? 0,
      noMatchCount: (json['noMatchCount'] as num?)?.toInt() ?? 0,
      failedCount: (json['failedCount'] as num?)?.toInt() ?? 0,
      totalAutomations: (json['totalAutomations'] as num?)?.toInt() ?? 0,
      activeAutomations: (json['activeAutomations'] as num?)?.toInt() ?? 0,
      pausedAutomations: (json['pausedAutomations'] as num?)?.toInt() ?? 0,
      chartValues: json['chartValues'] is List
          ? (json['chartValues'] as List)
              .map((value) => (value as num).toDouble())
              .toList(growable: false)
          : const [],
      chartLabels: json['chartLabels'] is List
          ? (json['chartLabels'] as List)
              .map((value) => value.toString())
              .toList(growable: false)
          : const [],
      automationRowSummaries: rows is List
          ? rows
              .whereType<Map>()
              .map((row) => DashboardAutomationRow.fromApi(
                  Map<String, dynamic>.from(row)))
              .toList(growable: false)
          : const [],
    );
  }
}

@immutable
class DashboardAutomationRow {
  const DashboardAutomationRow(
      {required this.id,
      this.accountId,
      required this.type,
      required this.statusText,
      required this.metricsText,
      required this.iconName,
      required this.isActive});
  final String id;
  final String? accountId;
  final String type;
  final String statusText;
  final String metricsText;
  final String iconName;
  final bool isActive;

  factory DashboardAutomationRow.fromApi(Map<String, dynamic> json) {
    return DashboardAutomationRow(
      id: json['id']?.toString() ?? '',
      accountId: json['accountId']?.toString(),
      type: json['type']?.toString() ?? 'Automation',
      statusText: json['statusText']?.toString() ?? '',
      metricsText: json['metricsText']?.toString() ?? '',
      iconName: json['iconName']?.toString() ?? 'comment',
      isActive: json['isActive'] == true,
    );
  }
}
