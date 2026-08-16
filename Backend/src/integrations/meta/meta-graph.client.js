import { MetaProviderError } from './meta.errors.js';

function accountFields() {
  // Business Login for Instagram already restricts authorization to
  // Professional accounts. The Instagram Login profile response does not
  // consistently expose `account_type`, so do not request that legacy field.
  return 'id,user_id,username,name,profile_picture_url';
}

function mediaFields() {
  return 'id,caption,media_type,media_url,permalink,timestamp,thumbnail_url';
}

export function createMetaGraphClient({ config, fetchImpl = fetch } = {}) {
  const base = config?.graphBaseUrl?.replace(/\/$/, '');
  const version = config?.apiVersion;
  const timeoutMs = config?.timeoutMs ?? 10000;

  async function request(path, { token, method = 'GET', query } = {}) {
    if (!base || !version) throw new MetaProviderError('Meta Graph API is not configured.');
    const url = new URL(`${base}/${version}/${path.replace(/^\//, '')}`);
    if (query) for (const [key, value] of Object.entries(query)) if (value !== undefined && value !== null) url.searchParams.set(key, String(value));
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetchImpl(url, {
        method,
        headers: { authorization: `Bearer ${token}` },
        signal: controller.signal,
      });
      let payload = {};
      try { payload = await response.json(); } catch { /* provider returned no JSON */ }
      if (!response.ok || payload.error) {
        const message = String(payload.error?.message ?? 'Meta Graph request failed.');
        const kind = /token|auth|permission|scope/i.test(message) ? 'auth'
          : response.status === 429 ? 'rate' : 'provider';
        throw new MetaProviderError('Meta Graph request failed.', { kind, providerCode: payload.error?.code, status: response.status });
      }
      return payload;
    } catch (error) {
      if (error instanceof MetaProviderError) throw error;
      if (error?.name === 'AbortError') throw new MetaProviderError('Meta Graph request timed out.', { kind: 'timeout' });
      throw new MetaProviderError('Meta Graph request was unavailable.', { kind: 'network' });
    } finally {
      clearTimeout(timeout);
    }
  }

  return {
    async getGrantedScopes({ accessToken }) {
      const payload = await request('me/permissions', { token: accessToken });
      if (!Array.isArray(payload.data)) {
        throw new MetaProviderError('Meta returned an invalid permissions response.', { kind: 'scope' });
      }

      return payload.data
        .filter((entry) => entry && entry.status === 'granted' && typeof entry.permission === 'string')
        .map((entry) => entry.permission);
    },

    async getAccountProfile({ accessToken, instagramUserId }) {
      // Instagram Login tokens address the authorized app user through /me.
      // The ID returned by the code exchange is still checked by the service.
      const payload = await request('me', { token: accessToken, query: { fields: accountFields() } });
      return {
        id: payload.id,
        webhookUserId: payload.user_id ? String(payload.user_id) : null,
        username: payload.username,
        name: payload.name ?? null,
        profilePictureUrl: payload.profile_picture_url ?? null,
        accountType: payload.account_type ?? null,
      };
    },

    async listMedia({ accessToken, instagramUserId, limit, after }) {
      const payload = await request(`${instagramUserId}/media`, {
        token: accessToken,
        query: { fields: mediaFields(), limit, after },
      });
      return {
        data: Array.isArray(payload.data) ? payload.data.map((media) => ({
          id: media.id,
          caption: media.caption ?? null,
          mediaType: media.media_type ?? null,
          mediaUrl: media.media_url ?? null,
          permalink: media.permalink ?? null,
          timestamp: media.timestamp ?? null,
          thumbnailUrl: media.thumbnail_url ?? null,
        })) : [],
        nextCursor: payload.paging?.cursors?.after ?? null,
      };
    },

    async getMedia({ accessToken, mediaId }) {
      const payload = await request(mediaId, {
        token: accessToken,
        query: { fields: `${mediaFields()},owner` },
      });
      return {
        id: payload.id,
        ownerId: payload.owner?.id ? String(payload.owner.id) : null,
        caption: payload.caption ?? null,
        mediaType: payload.media_type ?? null,
        mediaUrl: payload.media_url ?? null,
        permalink: payload.permalink ?? null,
        timestamp: payload.timestamp ?? null,
        thumbnailUrl: payload.thumbnail_url ?? null,
      };
    },

    async revokeToken({ accessToken }) {
      await request('me/permissions', { token: accessToken, method: 'DELETE' });
    },
  };
}
