import { defaultReplyService as defaultService } from './default-reply.service.js';

export function createDefaultReplyController({ service = defaultService } = {}) {
  return {
    get: async (req, res, next) => { try { return res.status(200).json({ success: true, data: { defaultReply: await service.get(req.authContext.userId, req.params.accountId) }, meta: {} }); } catch (error) { return next(error); } },
    put: async (req, res, next) => { try { return res.status(200).json({ success: true, data: { defaultReply: await service.put(req.authContext.userId, req.params.accountId, req.body) }, meta: {} }); } catch (error) { return next(error); } },
    patch: async (req, res, next) => { try { return res.status(200).json({ success: true, data: { defaultReply: await service.patch(req.authContext.userId, req.params.accountId, req.body) }, meta: {} }); } catch (error) { return next(error); } },
  };
}

export const defaultReplyController = createDefaultReplyController();
