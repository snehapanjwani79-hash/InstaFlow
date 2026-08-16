import { env } from './env.js';

export const metaConfig = {
  appId: env.META_APP_ID,
  appSecret: env.META_APP_SECRET,
  redirectUri: env.META_OAUTH_REDIRECT_URI,
  apiVersion: env.META_API_VERSION,
  authorizeUrl: env.META_OAUTH_AUTHORIZE_URL,
  tokenUrl: env.META_OAUTH_TOKEN_URL,
  graphBaseUrl: env.META_GRAPH_API_BASE_URL,
  requiredScopes: env.META_REQUIRED_SCOPES.split(',').map((scope) => scope.trim()).filter(Boolean),
  timeoutMs: env.META_HTTP_TIMEOUT_MS,
};

