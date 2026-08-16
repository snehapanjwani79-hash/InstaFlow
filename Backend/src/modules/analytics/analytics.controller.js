import { analyticsService as defaultService } from './analytics.service.js';

export function createAnalyticsController({ service = defaultService } = {}) {
  return {
    summary: async (req, res, next) => {
      try { return res.status(200).json({ success: true, data: await service.summary(req.authContext.userId, req.query), meta: {} }); } catch (error) { return next(error); }
    },
    automation: async (req, res, next) => {
      try { return res.status(200).json({ success: true, data: await service.automation(req.authContext.userId, req.params.id, req.query), meta: {} }); } catch (error) { return next(error); }
    },
  };
}

export const analyticsController = createAnalyticsController();
