/// Generic paginated API result model.
class PagedResult<T> {
  const PagedResult({
    required this.items,
    this.nextCursor,
    this.hasMore = false,
    this.totalCount,
  });

  final List<T> items;
  final String? nextCursor;
  final bool hasMore;
  final int? totalCount;

  PagedResult<T> copyWith({
    List<T>? items,
    String? nextCursor,
    bool? hasMore,
    int? totalCount,
  }) {
    return PagedResult<T>(
      items: items ?? this.items,
      nextCursor: nextCursor ?? this.nextCursor,
      hasMore: hasMore ?? this.hasMore,
      totalCount: totalCount ?? this.totalCount,
    );
  }
}
