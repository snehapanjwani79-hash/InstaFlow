class ClerkAuthException implements Exception {
  const ClerkAuthException(this.message);

  final String message;

  @override
  String toString() => message;
}
