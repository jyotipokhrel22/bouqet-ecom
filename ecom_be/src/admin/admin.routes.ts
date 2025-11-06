import { Router } from 'express';
import { validateData } from '../middlewares/validateData';
import * as cont from './admin.controllers';
import * as schemas from './admin.schema';
import * as validators from './admin.validators';

const router = Router();

router.post('/users/list', validateData(schemas.USER_LIST_FETCH_SCHEMA), cont.adminContFetchUsers);

router.patch(
  '/users/:userId/ban',
  validateData(schemas.USER_ALTER_BAN_SCHEMA, 'params'),
  validators.validateUserBanOrUnban('ban'),
  cont.adminContBanUser
);
router.patch(
  '/users/:userId/unban',
  validateData(schemas.USER_ALTER_BAN_SCHEMA, 'params'),
  validators.validateUserBanOrUnban('unban'),
  cont.adminContUnbanUser
);

export default router;
