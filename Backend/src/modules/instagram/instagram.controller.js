import { instagramService as defaultInstagramService } from './instagram.service.js';

export function createInstagramController({ service = defaultInstagramService } = {}) {
  return {
    start: async (req, res, next) => {
      try { return res.status(200).json({ success: true, data: await service.start({ userId: req.authContext.userId, ...req.body }), meta: {} }); } catch (error) { return next(error); }
    },
    callback: async (req, res, next) => {
      try { const result = await service.callback(req.query); return res.redirect(303, result.redirectUrl); } catch (error) { return next(error); }
    },
    listAccounts: async (req, res, next) => {
      try { return res.status(200).json({ success: true, data: await service.listAccounts(req.authContext.userId, req.query), meta: {} }); } catch (error) { return next(error); }
    },
    reconnect: async (req, res, next) => {
      try { return res.status(200).json({ success: true, data: await service.reconnect(req.authContext.userId, req.params.id, req.body), meta: {} }); } catch (error) { return next(error); }
    },
    disconnect: async (req, res, next) => {
      try { return res.status(200).json({ success: true, data: { account: await service.disconnect(req.authContext.userId, req.params.id) }, meta: {} }); } catch (error) { return next(error); }
    },
    media: async (req, res, next) => {
      try { return res.status(200).json({ success: true, data: await service.listMedia(req.authContext.userId, req.params.id, req.query), meta: {} }); } catch (error) { return next(error); }
    },
  };
}

export const instagramController = createInstagramController();

