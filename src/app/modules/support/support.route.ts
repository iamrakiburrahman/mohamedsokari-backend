import express from 'express';
import { USER_ROLES } from '../../../enums/user';
import { SupportController } from './support.controller';
import auth from '../../middleware/auth';

const router = express.Router();

router
     .put('/', auth(USER_ROLES.ADMIN, USER_ROLES.SUPER_ADMIN), SupportController.addSupport)
     .get('/', auth(USER_ROLES.USER, USER_ROLES.ADMIN, USER_ROLES.SUPER_ADMIN), SupportController.getSupport);

export const SupportRoutes = router;
