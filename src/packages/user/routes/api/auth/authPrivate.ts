import { auth } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';

const authPrivateRouter: IRouter = NodeServer.server().getRouter();
const controller = require('./../../../controller/auth/AuthController');

authPrivateRouter.post(auth.LOGOUT, controller.logout);
authPrivateRouter.post(auth.SET_PASSWORD, controller.setPassword);
authPrivateRouter.post(auth.RESET_PASSWORD, controller.resetPassword);
authPrivateRouter.get(auth.TOKEN, controller.token);
authPrivateRouter.get(auth.VERIFY_TOKEN, controller.verifyToken);
authPrivateRouter.get(auth.GET_ME, controller.getMe);
authPrivateRouter.put(auth.UPDATE_ME, controller.updateMe);

export default authPrivateRouter;
