import { auth } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';

const authRouter: IRouter = NodeServer.server().getRouter();
const controller = require('./../../../controller/auth/AuthController');

// TODO: remove apply of validator middleware, we  need to find a better approach to apply middleware
authRouter.post(auth.LOGIN, controller.login);
authRouter.post(auth.REGISTER, controller.register);
authRouter.post(auth.RESEND_VERIFICATION, controller.resendVerificationToken);
authRouter.post(auth.FORGOT_PASSWORD, controller.forgetPassword);

export default authRouter;
