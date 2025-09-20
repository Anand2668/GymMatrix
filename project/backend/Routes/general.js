import auth from '../Auth/auth.js';
import express from 'express';
import * as generalController from '../Controllers/general.js';    

const router = express.Router();

router.get('/expiring-member',auth,generalController.expiringmember);
router.get('/monthly-revenue',auth,generalController.monthlyrevenue);
router.get('/total-revenue',auth,generalController.totalrevenue);


export default router;    