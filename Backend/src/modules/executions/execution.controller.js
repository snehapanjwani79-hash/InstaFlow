import { executionService as defaultService } from './execution.service.js';

export function createExecutionController({ service = defaultService } = {}) {
  return {
    list: async (req, res, next) => {
      try { const result = await service.list(req.authContext.userId, req.query); return res.status(200).json({ success: true, data: result.executions, meta: { nextCursor: result.nextCursor } }); } catch (error) { return next(error); }
    },
  };
}

export const executionController = createExecutionController();
