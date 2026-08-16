import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../api/api_client.dart';

class HealthSnapshot {
  const HealthSnapshot({
    required this.status,
    required this.databaseStatus,
    required this.queueStatus,
    this.databaseLatencyMs,
  });

  final String status;
  final String databaseStatus;
  final String queueStatus;
  final int? databaseLatencyMs;

  bool get isUp => status == 'UP';

  factory HealthSnapshot.fromJson(dynamic value) {
    if (value is! Map) throw const FormatException('Health data must be an object.');
    final database = value['database'];
    final queue = value['queue'];
    if (database is! Map) throw const FormatException('Health dependencies are missing.');
    return HealthSnapshot(
      status: value['status']?.toString() ?? 'DOWN',
      databaseStatus: database['status']?.toString() ?? 'unknown',
      queueStatus: queue is Map ? queue['status']?.toString() ?? 'unknown' : 'not_configured',
      databaseLatencyMs: database['latencyMs'] is num ? (database['latencyMs'] as num).toInt() : null,
    );
  }
}

class HealthApi {
  const HealthApi({required this.client});

  final ApiClient client;

  Future<HealthSnapshot> check() async {
    final response = await client.get<HealthSnapshot>(
      '/health',
      decode: HealthSnapshot.fromJson,
    );
    return response.data;
  }
}

final healthApiProvider = Provider<HealthApi>((ref) {
  return HealthApi(client: ref.watch(apiClientProvider));
});
