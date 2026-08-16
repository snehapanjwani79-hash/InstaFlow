import { Router } from 'express';
import { authenticate } from '../../middlewares/authenticate.js';
import { validate } from '../../middlewares/validate.js';
import { unprocessableEntity } from '../../shared/errors/app.error.js';
import { instagramController } from './instagram.controller.js';
import {
  accountListQuerySchema,
  accountParamsSchema,
  disconnectSchema,
  mediaQuerySchema,
  oauthCallbackQuerySchema,
  oauthStartSchema,
} from './instagram.schemas.js';

const router = Router();

router.post('/oauth/start', authenticate, validate({ body: oauthStartSchema, errorFactory: unprocessableEntity }), instagramController.start);
router.get('/oauth/callback', validate({ query: oauthCallbackQuerySchema }), instagramController.callback);
router.get('/accounts', authenticate, validate({ query: accountListQuerySchema }), instagramController.listAccounts);
router.post('/accounts/:id/reconnect', authenticate, validate({ params: accountParamsSchema, body: oauthStartSchema, errorFactory: unprocessableEntity }), instagramController.reconnect);
router.delete('/accounts/:id', authenticate, validate({ params: accountParamsSchema, body: disconnectSchema, errorFactory: unprocessableEntity }), instagramController.disconnect);
router.get('/accounts/:id/media', authenticate, validate({ params: accountParamsSchema, query: mediaQuerySchema }), instagramController.media);

export default router;

