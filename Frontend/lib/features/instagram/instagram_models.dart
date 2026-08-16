import 'package:flutter/foundation.dart';

enum AccountStatus {
  connected,
  reauthRequired,
  connecting,
  disconnected,
}

@immutable
class InstagramAccountModel {
  const InstagramAccountModel({
    required this.id,
    required this.username,
    required this.displayName,
    this.avatarUrl,
    required this.status,
    this.statusMessage,
    this.postsCount = 0,
    this.followersCount = 0,
    this.isConnected = true,
  });

  final String id;
  final String username;
  final String displayName;
  final String? avatarUrl;
  final AccountStatus status;
  final String? statusMessage;
  final int postsCount;
  final int followersCount;
  final bool isConnected;

  factory InstagramAccountModel.fromApi(Map<String, dynamic> json) {
    final connectionStatus = json['connectionStatus']?.toString().toUpperCase();
    final status = switch (connectionStatus) {
      'CONNECTED' => AccountStatus.connected,
      'REAUTH_REQUIRED' => AccountStatus.reauthRequired,
      'DISCONNECTED' => AccountStatus.disconnected,
      _ => AccountStatus.connecting,
    };
    final username = json['username']?.toString() ?? '';
    return InstagramAccountModel(
      id: json['id']?.toString() ?? '',
      username: username,
      displayName: username,
      status: status,
      statusMessage: switch (status) {
        AccountStatus.connected => 'Ready',
        AccountStatus.reauthRequired => 'Reauthentication required',
        AccountStatus.disconnected => 'Disconnected',
        AccountStatus.connecting => 'Connecting',
      },
      isConnected: status == AccountStatus.connected,
    );
  }

  InstagramAccountModel copyWith({
    String? id,
    String? username,
    String? displayName,
    String? avatarUrl,
    AccountStatus? status,
    String? statusMessage,
    int? postsCount,
    int? followersCount,
    bool? isConnected,
  }) {
    return InstagramAccountModel(
      id: id ?? this.id,
      username: username ?? this.username,
      displayName: displayName ?? this.displayName,
      avatarUrl: avatarUrl ?? this.avatarUrl,
      status: status ?? this.status,
      statusMessage: statusMessage ?? this.statusMessage,
      postsCount: postsCount ?? this.postsCount,
      followersCount: followersCount ?? this.followersCount,
      isConnected: isConnected ?? this.isConnected,
    );
  }
}

enum MediaType {
  image,
  video,
  reel,
  carouselAlbum,
  unknown,
}

@immutable
class PostMediaModel {
  const PostMediaModel({
    required this.id,
    this.caption,
    required this.mediaType,
    this.mediaUrl,
    this.thumbnailUrl,
    this.permalink,
    this.publishedAt,
  });

  final String id;
  final String? caption;
  final MediaType mediaType;
  final String? mediaUrl;
  final String? thumbnailUrl;
  final String? permalink;
  final DateTime? publishedAt;

  String? get displayUrl {
    final preferred =
        mediaType == MediaType.video || mediaType == MediaType.reel
            ? thumbnailUrl ?? mediaUrl
            : mediaUrl ?? thumbnailUrl;
    return preferred == null || preferred.isEmpty ? null : preferred;
  }

  factory PostMediaModel.fromApi(Map<String, dynamic> json) {
    final rawType = json['mediaType']?.toString().toUpperCase();
    return PostMediaModel(
      id: json['id']?.toString() ?? '',
      caption: json['caption']?.toString(),
      mediaType: switch (rawType) {
        'IMAGE' => MediaType.image,
        'VIDEO' => MediaType.video,
        'REEL' || 'REELS' => MediaType.reel,
        'CAROUSEL_ALBUM' => MediaType.carouselAlbum,
        _ => MediaType.unknown,
      },
      mediaUrl: json['mediaUrl']?.toString(),
      thumbnailUrl: json['thumbnailUrl']?.toString(),
      permalink: json['permalink']?.toString(),
      publishedAt: DateTime.tryParse(json['timestamp']?.toString() ?? ''),
    );
  }
}
