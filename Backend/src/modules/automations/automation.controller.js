import { automationService as defaultService } from './automation.service.js';

export function createAutomationController({ service = defaultService } = {}) {
  return {
    create: async (req, res, next) => { try { return res.status(201).json({ success: true, data: { automation: await service.create(req.authContext.userId, req.body) }, meta: {} }); } catch (error) { return next(error); } },
    list: async (req, res, next) => { try { const result = await service.list(req.authContext.userId, req.query); return res.status(200).json({ success: true, data: { automations: result.automations }, meta: { nextCursor: result.nextCursor } }); } catch (error) { return next(error); } },
    get: async (req, res, next) => { try { return res.status(200).json({ success: true, data: { automation: await service.get(req.authContext.userId, req.params.id) }, meta: {} }); } catch (error) { return next(error); } },
    update: async (req, res, next) => { try { return res.status(200).json({ success: true, data: { automation: await service.update(req.authContext.userId, req.params.id, req.body) }, meta: {} }); } catch (error) { return next(error); } },
    activate: async (req, res, next) => { try { return res.status(200).json({ success: true, data: { automation: await service.activate(req.authContext.userId, req.params.id) }, meta: {} }); } catch (error) { return next(error); } },
    pause: async (req, res, next) => { try { return res.status(200).json({ success: true, data: { automation: await service.pause(req.authContext.userId, req.params.id) }, meta: {} }); } catch (error) { return next(error); } },
    archive: async (req, res, next) => { try { await service.archive(req.authContext.userId, req.params.id); return res.status(204).send(); } catch (error) { return next(error); } },
  };
}

export const automationController = createAutomationController();
