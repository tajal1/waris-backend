import { auth } from '../../urls'
import { NodeServer, IRouter } from 'lib-node-server'
const controller = require('./../../../controller/auth/AuthController')

const authRouter: IRouter = NodeServer.server().router()
const partnerController = require('./../../../controller/auth/AuthController')
const agentController = require('./../../../controller/auth/AgencyAuthController')

// TODO: remove apply of validator middleware, we  need to find a better approach to apply middleware
// Partner API
authRouter.post(auth.PARTNER_LOGIN, partnerController.login)
authRouter.get(auth.PARTNER_VERIFY_TOKEN, controller.verifyToken)

// Agency API
authRouter.post(auth.AGENCY_LOGIN, agentController.login)

authRouter.post(auth.REGISTER, partnerController.register)
authRouter.post(auth.RESEND_VERIFICATION, partnerController.resendVerificationToken)
authRouter.post(auth.FORGOT_PASSWORD, partnerController.forgetPassword)

export default authRouter
