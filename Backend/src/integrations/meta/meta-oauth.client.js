import { MetaProviderError, metaConfigurationError } from './meta.errors.js';

function requiredConfig(config) {
  if (!config?.appId || !config.appSecret || !config.redirectUri) throw metaConfigurationError();
}

async function readJson(response) {
  let payload;
  try { payload = await response.json(); } catch { payload = {}; }
  return payload;
}

export function createMetaOAuthClient({ config, fetchImpl = fetch } = {}) {
  const settings = {
    appId: config?.appId,
    appSecret: config?.appSecret,
    redirectUri: config?.redirectUri,
    apiVersion: config?.apiVersion,
    authorizeUrl: config?.authorizeUrl,
    tokenUrl: config?.tokenUrl,
    graphBaseUrl: config?.graphBaseUrl,
    requiredScopes: config?.requiredScopes ?? [],
    timeoutMs: config?.timeoutMs ?? 10000,
  };

  function buildAuthorizationUrl(state) {
    requiredConfig(settings);
    const url = new URL(settings.authorizeUrl);
    url.search = new URLSearchParams({
      force_reauth: 'true',
      client_id: settings.appId,
      redirect_uri: settings.redirectUri,
      response_type: 'code',
      scope: settings.requiredScopes.join(','),
      state,
    }).toString();
    return url.toString();
  }

  async function request(url, options) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), settings.timeoutMs);
    try {
      const response = await fetchImpl(url, { ...options, signal: controller.signal });
      const payload = await readJson(response);
      if (!response.ok || payload.error) {
        const providerError = payload.error ?? {};
        const message = String(providerError.message ?? 'Meta request failed.');
        const kind = /token|auth|permission|scope/i.test(message) ? 'auth'
          : response.status === 429 ? 'rate' : 'provider';
        throw new MetaProviderError('Meta request failed.', { kind, providerCode: providerError.code, status: response.status });
      }
      return payload;
    } catch (error) {
      if (error instanceof MetaProviderError) throw error;
      if (error?.name === 'AbortError') throw new MetaProviderError('Meta request timed out.', { kind: 'timeout' });
      throw new MetaProviderError('Meta request was unavailable.', { kind: 'network' });
    } finally {
      clearTimeout(timeout);
    }
  }

  return {
    buildAuthorizationUrl,
    async exchangeCode(code) {
      requiredConfig(settings);
      if (typeof code !== 'string' || code.length === 0) throw new MetaProviderError('Authorization was denied.', { kind: 'auth' });
      const form = new URLSearchParams({
        client_id: settings.appId,
        client_secret: settings.appSecret,
        grant_type: 'authorization_code',
        redirect_uri: settings.redirectUri,
        code,
      });
      const shortLived = await request(settings.tokenUrl, {
        method: 'POST',
        headers: { 'content-type': 'application/x-www-form-urlencoded' },
        body: form,
      });
      if (!shortLived.access_token || !shortLived.user_id) throw new MetaProviderError('Meta returned an invalid token response.');

      const exchangeUrl = new URL(`${settings.graphBaseUrl.replace(/\/$/, '')}/access_token`);
      exchangeUrl.search = new URLSearchParams({
        grant_type: 'ig_exchange_token',
        client_secret: settings.appSecret,
        access_token: shortLived.access_token,
      }).toString();
      const longLived = await request(exchangeUrl, { headers: { authorization: `Bearer ${shortLived.access_token}` } });
      return {
        accessToken: longLived.access_token ?? shortLived.access_token,
        instagramUserId: String(shortLived.user_id),
        expiresIn: Number(longLived.expires_in ?? shortLived.expires_in ?? 0) || null,
        scopes: Array.isArray(shortLived.permissions) ? shortLived.permissions : (Array.isArray(shortLived.scopes) ? shortLived.scopes : []),
      };
    },

    async refreshToken({ accessToken }) {
      requiredConfig(settings);
      const refreshUrl = new URL(`${settings.graphBaseUrl.replace(/\/$/, '')}/refresh_access_token`);
      refreshUrl.search = new URLSearchParams({
        grant_type: 'ig_refresh_token',
        access_token: accessToken,
      }).toString();
      const refreshed = await request(refreshUrl, { headers: { authorization: `Bearer ${accessToken}` } });
      if (!refreshed.access_token) throw new MetaProviderError('Meta returned an invalid refreshed token response.');
      return {
        accessToken: refreshed.access_token,
        expiresIn: Number(refreshed.expires_in ?? 0) || null,
      };
    },
  };
}
