import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/api/api_error.dart';
import '../../core/widgets/async_view.dart';
import '../../shared/models/paged_result.dart';
import '../../shared/widgets/app_bottom_sheet.dart';
import '../../shared/widgets/motion_tokens.dart';
import '../../shared/widgets/skeleton_loader.dart';
import '../../shared/widgets/tactile_button.dart';
import '../../shared/widgets/tactile_card.dart';
import 'instagram_controller.dart';
import 'instagram_models.dart';

class PostPickerScreen extends ConsumerStatefulWidget {
  const PostPickerScreen({super.key, required this.account});

  final InstagramAccountModel account;

  @override
  ConsumerState<PostPickerScreen> createState() => _PostPickerScreenState();
}

class _PostPickerScreenState extends ConsumerState<PostPickerScreen> {
  PostMediaModel? _selectedPost;
  bool _isLoadingMore = false;

  Future<void> _refresh() {
    return ref
        .read(postMediaProvider(widget.account.id).notifier)
        .refreshMedia();
  }

  Future<void> _loadMore() async {
    if (_isLoadingMore) return;
    setState(() => _isLoadingMore = true);
    await ref.read(postMediaProvider(widget.account.id).notifier).loadMore();
    if (mounted) setState(() => _isLoadingMore = false);
  }

  void _onPostSelected(PostMediaModel post) {
    setState(() => _selectedPost = post);
    _showSelectionSheet(post);
  }

  void _showSelectionSheet(PostMediaModel post) {
    AppBottomSheet.show(
      context: context,
      builder: (sheetContext) {
        final theme = Theme.of(sheetContext);
        return Padding(
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 8),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  ClipRRect(
                    borderRadius: BorderRadius.circular(10),
                    child: _MediaThumbnail(post: post, size: 68),
                  ),
                  const SizedBox(width: 14),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          post.caption?.trim().isNotEmpty == true
                              ? post.caption!
                              : 'Instagram post',
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                          style: theme.textTheme.titleMedium?.copyWith(
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          _metadata(post),
                          style: theme.textTheme.bodySmall?.copyWith(
                            color: theme.colorScheme.onSurfaceVariant,
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 20),
              TactileButton(
                isFullWidth: true,
                onPressed: () {
                  Navigator.of(sheetContext).pop();
                  Navigator.of(context).pop(post);
                },
                child: const Text('Use selected post'),
              ),
              const SizedBox(height: 12),
            ],
          ),
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    final mediaAsync = ref.watch(postMediaProvider(widget.account.id));
    final theme = Theme.of(context);
    final isReduced = MotionTokens.isReducedMotion(context, ref);

    return Scaffold(
      appBar: AppBar(
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_rounded),
          onPressed: () => Navigator.of(context).pop(),
        ),
        title: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Choose a post',
              style: theme.textTheme.titleMedium?.copyWith(
                fontWeight: FontWeight.bold,
              ),
            ),
            Text(
              '@${widget.account.username} • Eligible media',
              style: theme.textTheme.bodySmall?.copyWith(
                color: theme.colorScheme.onSurfaceVariant,
                fontSize: 11,
              ),
            ),
          ],
        ),
        actions: [
          TactileCard(
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
            borderRadius: 16,
            onTap: () => Navigator.of(context).pop(),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                const Icon(Icons.camera_alt_outlined,
                    size: 14, color: Color(0xFF8B1E2D)),
                const SizedBox(width: 4),
                Text(
                  '@${widget.account.username}',
                  style: theme.textTheme.bodySmall?.copyWith(
                    fontWeight: FontWeight.w600,
                    fontSize: 11,
                  ),
                ),
                const SizedBox(width: 2),
                const Icon(Icons.keyboard_arrow_down_rounded, size: 14),
              ],
            ),
          ),
          const SizedBox(width: 16),
        ],
      ),
      body: SafeArea(
        child: RefreshIndicator(
          onRefresh: _refresh,
          child: ListView(
            physics: const AlwaysScrollableScrollPhysics(),
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            children: [
              AsyncView<PagedResult<PostMediaModel>>(
                value: mediaAsync,
                onRetry: _refresh,
                loading: _buildSkeletonGrid,
                error: (error, _) => _buildErrorState(error, theme),
                data: (result) {
                  if (result.items.isEmpty) return _buildEmptyGridState(theme);
                  return Column(
                    children: [
                      _buildMediaGrid(result.items, theme, isReduced),
                      if (result.hasMore) ...[
                        const SizedBox(height: 16),
                        TactileButton(
                          outlined: true,
                          isFullWidth: true,
                          isLoading: _isLoadingMore,
                          onPressed: _isLoadingMore ? null : _loadMore,
                          child: const Text('Load more posts'),
                        ),
                      ],
                    ],
                  );
                },
              ),
              const SizedBox(height: 16),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildMediaGrid(
      List<PostMediaModel> posts, ThemeData theme, bool isReduced) {
    return GridView.builder(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 3,
        crossAxisSpacing: 8,
        mainAxisSpacing: 8,
      ),
      itemCount: posts.length,
      itemBuilder: (context, index) {
        final post = posts[index];
        final isSelected = _selectedPost?.id == post.id;
        return GestureDetector(
          key: ValueKey('post-${post.id}'),
          onTap: () => _onPostSelected(post),
          child: AnimatedContainer(
            duration:
                isReduced ? Duration.zero : const Duration(milliseconds: 180),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(10),
              border: Border.all(
                color:
                    isSelected ? theme.colorScheme.primary : Colors.transparent,
                width: isSelected ? 3 : 0,
              ),
            ),
            child: ClipRRect(
              borderRadius: BorderRadius.circular(isSelected ? 7 : 10),
              child: Stack(
                fit: StackFit.expand,
                children: [
                  _MediaThumbnail(post: post),
                  if (post.mediaType == MediaType.video ||
                      post.mediaType == MediaType.reel)
                    Positioned(
                      top: 6,
                      left: 6,
                      child: Container(
                        padding: const EdgeInsets.all(3),
                        decoration: BoxDecoration(
                          color: Colors.black.withOpacity(0.55),
                          shape: BoxShape.circle,
                        ),
                        child: const Icon(Icons.play_arrow_rounded,
                            size: 14, color: Colors.white),
                      ),
                    ),
                  if (isSelected)
                    Positioned(
                      top: 6,
                      right: 6,
                      child: Container(
                        width: 22,
                        height: 22,
                        decoration: BoxDecoration(
                          color: theme.colorScheme.primary,
                          shape: BoxShape.circle,
                        ),
                        child: const Icon(Icons.check_rounded,
                            size: 14, color: Colors.white),
                      ),
                    ),
                ],
              ),
            ),
          ),
        );
      },
    );
  }

  Widget _buildErrorState(Object error, ThemeData theme) {
    final apiError = error is ApiError ? error : null;
    final reauth = apiError?.isReauthRequired == true;
    return TactileCard(
      padding: const EdgeInsets.all(28),
      child: Column(
        children: [
          Icon(reauth ? Icons.link_off_rounded : Icons.error_outline_rounded,
              size: 40, color: theme.colorScheme.error),
          const SizedBox(height: 12),
          Text(
            reauth ? 'Reconnect Instagram' : 'Could not load posts',
            style: theme.textTheme.titleMedium?.copyWith(
              fontWeight: FontWeight.bold,
            ),
          ),
          const SizedBox(height: 6),
          Text(
            reauth
                ? '@${widget.account.username} needs to be reconnected before posts can be loaded.'
                : apiError?.message ??
                    'Please check your connection and try again.',
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 18),
          TactileButton(
            onPressed: reauth ? () => Navigator.of(context).pop() : _refresh,
            child: Text(reauth ? 'Back to accounts' : 'Try again'),
          ),
        ],
      ),
    );
  }

  Widget _buildEmptyGridState(ThemeData theme) {
    return TactileCard(
      padding: const EdgeInsets.all(28),
      child: Column(
        children: [
          Icon(Icons.photo_library_outlined,
              color: theme.colorScheme.primary, size: 40),
          const SizedBox(height: 16),
          Text('No eligible posts yet',
              style: theme.textTheme.titleMedium
                  ?.copyWith(fontWeight: FontWeight.bold)),
          const SizedBox(height: 6),
          const Text(
            'New posts and reels will appear here once published on Instagram.',
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 20),
          TactileButton(
            outlined: true,
            onPressed: _refresh,
            child: const Text('Refresh'),
          ),
        ],
      ),
    );
  }

  Widget _buildSkeletonGrid() {
    return GridView.builder(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 3,
        crossAxisSpacing: 8,
        mainAxisSpacing: 8,
      ),
      itemCount: 9,
      itemBuilder: (_, __) => const SkeletonLoader(borderRadius: 10),
    );
  }

  String _metadata(PostMediaModel post) {
    final type = switch (post.mediaType) {
      MediaType.image => 'Image',
      MediaType.video => 'Video',
      MediaType.reel => 'Reel',
      MediaType.carouselAlbum => 'Carousel',
      MediaType.unknown => 'Media',
    };
    final date = post.publishedAt;
    return date == null
        ? type
        : '$type • ${date.year}-${date.month.toString().padLeft(2, '0')}-${date.day.toString().padLeft(2, '0')}';
  }
}

class _MediaThumbnail extends StatelessWidget {
  const _MediaThumbnail({required this.post, this.size});

  final PostMediaModel post;
  final double? size;

  @override
  Widget build(BuildContext context) {
    final url = post.displayUrl;
    if (url == null) return _placeholder();
    return Image.network(
      url,
      width: size,
      height: size,
      fit: BoxFit.cover,
      loadingBuilder: (context, child, progress) =>
          progress == null ? child : _placeholder(showProgress: true),
      errorBuilder: (_, __, ___) => _placeholder(),
    );
  }

  Widget _placeholder({bool showProgress = false}) {
    return Container(
      width: size,
      height: size,
      color: const Color(0xFFFBE8EC),
      alignment: Alignment.center,
      child: showProgress
          ? const SizedBox(
              width: 18,
              height: 18,
              child: CircularProgressIndicator(strokeWidth: 2),
            )
          : const Icon(Icons.image_outlined, color: Color(0xFF8B1E2D)),
    );
  }
}
