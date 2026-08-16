/// Production application configuration.
class AppConfig {
  const AppConfig({
    required this.apiBaseUrl,
    required this.clerkPublishableKey,
    required this.environment,
    this.enableMockData = false,
    this.mockDelayMs = 0,
  });

  final String apiBaseUrl;
  final String clerkPublishableKey;
  final String environment;
  final bool enableMockData;
  final int mockDelayMs;

  static const environmentName = String.fromEnvironment(
    'INSTAFLOW_ENV',
    defaultValue: 'development',
  );

  static const apiBaseUrlOverride = String.fromEnvironment(
    'INSTAFLOW_API_BASE_URL',
  );

  static const clerkPublishableKeyOverride = String.fromEnvironment(
    'CLERK_PUBLISHABLE_KEY',
  );

  static AppConfig fromEnvironment() {
    final baseConfig = switch (environmentName) {
      'staging' => staging,
      'production' => production,
      _ => development,
    };

    if (clerkPublishableKeyOverride.isEmpty) return baseConfig;
    return AppConfig(
      apiBaseUrl: baseConfig.apiBaseUrl,
      clerkPublishableKey: clerkPublishableKeyOverride,
      environment: baseConfig.environment,
      enableMockData: baseConfig.enableMockData,
      mockDelayMs: baseConfig.mockDelayMs,
    );
  }

  AppConfig withBaseUrlOverride() {
    if (apiBaseUrlOverride.isEmpty) return this;
    return AppConfig(
      apiBaseUrl: apiBaseUrlOverride,
      clerkPublishableKey: clerkPublishableKey,
      environment: environment,
      enableMockData: enableMockData,
      mockDelayMs: mockDelayMs,
    );
  }

  static const production = AppConfig(
    apiBaseUrl: 'https://instaflow-api.onrender.com/api/v1',
    clerkPublishableKey: '',
    environment: 'production',
    enableMockData: false,
    mockDelayMs: 0,
  );

  static const staging = AppConfig(
    apiBaseUrl: 'https://staging-api.instaflow.app/api/v1',
    clerkPublishableKey: '',
    environment: 'staging',
    enableMockData: false,
    mockDelayMs: 0,
  );

  static const development = AppConfig(
    apiBaseUrl: 'http://127.0.0.1:5000/api/v1',
    clerkPublishableKey: '',
    environment: 'development',
    enableMockData: false,
    mockDelayMs: 0,
  );
}
