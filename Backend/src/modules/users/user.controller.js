import { userService as defaultUserService } from './user.service.js';

export function createUserController({ service = defaultUserService } = {}) {
  return {
    getMe: async (req, res, next) => {
      try {
        const data = await service.getMe(req.authContext.userId);
        return res.status(200).json({ success: true, data, meta: {} });
      } catch (error) {
        return next(error);
      }
    },

    updateMe: async (req, res, next) => {
      try {
        const data = await service.updateProfile(req.authContext.userId, req.body);
        return res.status(200).json({ success: true, data, meta: {} });
      } catch (error) {
        return next(error);
      }
    },
  };
}

export const userController = createUserController();

