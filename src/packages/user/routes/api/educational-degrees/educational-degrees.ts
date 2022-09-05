import { educationalDegrees } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const educationalDegreesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/educationalDegree/EducationalDegreesController');
educationalDegreesRouter.post(educationalDegrees.POST_EDUCATIONALDEGREE, controller.createEducationalDegree);
educationalDegreesRouter.put(educationalDegrees.PUT_EDUCATIONALDEGREE, controller.updateEducationalDegree);
educationalDegreesRouter.patch(educationalDegrees.PATCH_EDUCATIONALDEGREE, controller.patchEducationalDegree);
educationalDegreesRouter.get(educationalDegrees.GET_EDUCATIONALDEGREES, controller.getEducationalDegrees);
educationalDegreesRouter.get(educationalDegrees.GET_EDUCATIONALDEGREE, controller.getEducationalDegree);
educationalDegreesRouter.delete(educationalDegrees.DELETE_EDUCATIONALDEGREE, controller.deleteEducationalDegree);

export default educationalDegreesRouter;
