import { auth } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';

const authPrivateRouter: IRouter = NodeServer.server().getRouter();
const controller = require('./../../../controller/auth/AuthController');
const agencyController = require('./../../../controller/auth/AgencyAuthController');

// Partner API
authPrivateRouter.get(auth.PARTNER_TOKEN, controller.token);
authPrivateRouter.get(auth.PARTNER_VERIFY_TOKEN, controller.verifyToken);
authPrivateRouter.get(auth.PARTNER_GET_ME, controller.getMe);

// Agency API
authPrivateRouter.get(auth.AGENCY_TOKEN, agencyController.token);
authPrivateRouter.get(auth.AGENCY_VERIFY_TOKEN, agencyController.verifyToken);
authPrivateRouter.get(auth.AGENCY_GET_ME, agencyController.getMe);

authPrivateRouter.post(auth.LOGOUT, controller.logout);
authPrivateRouter.post(auth.SET_PASSWORD, controller.setPassword);
authPrivateRouter.post(auth.RESET_PASSWORD, controller.resetPassword);
authPrivateRouter.put(auth.UPDATE_ME, controller.updateMe);

export default authPrivateRouter;
