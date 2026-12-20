import express from 'express';
import { GA4Controller } from './fireBase.controller';
const router = express.Router();

router.post('/track-event', GA4Controller.trackEvent);

export const FireBaseRoute = router;
