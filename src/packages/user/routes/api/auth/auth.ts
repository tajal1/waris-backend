import { auth } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
import { validate } from '../../../validation/validationMiddleware';

const authRouter: IRouter = NodeServer.server().getRouter();
const controller = require('./../../../controller/auth/AuthController');
const agencyController = require('./../../../controller/auth/AgencyAuthController');

// TODO: remove apply of validator middleware, we  need to find a better approach to apply middleware
// Partner API
authRouter.post(auth.PARTNER_LOGIN, validate(), controller.login);

// Agency API
authRouter.post(auth.AGENCY_LOGIN, validate(), agencyController.login);

authRouter.post(auth.REGISTER, controller.register);
authRouter.post(auth.RESEND_VERIFICATION, controller.resendVerificationToken);
authRouter.post(auth.FORGOT_PASSWORD, controller.forgetPassword);

export default authRouter;
