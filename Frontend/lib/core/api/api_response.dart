class ApiResponse<T> {
  const ApiResponse({required this.data, this.meta = const {}});

  final T data;
  final Map<String, dynamic> meta;
}
