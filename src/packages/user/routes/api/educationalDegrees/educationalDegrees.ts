import { educationalDegrees } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const educationalDegreesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/educationalDegree/EducationalDegreesController');

educationalDegreesRouter.get(educationalDegrees.GET_EDUCATIONALDEGREE, controller.getEducationalDegree);
educationalDegreesRouter.put(educationalDegrees.PUT_EDUCATIONALDEGREE, controller.updateEducationalDegree);
educationalDegreesRouter.post(educationalDegrees.POST_EDUCATIONALDEGREE, controller.createEducationalDegree);
educationalDegreesRouter.patch(educationalDegrees.PATCH_EDUCATIONALDEGREE, controller.patchEducationalDegree);
educationalDegreesRouter.delete(educationalDegrees.DELETE_EDUCATIONALDEGREE, controller.deleteEducationalDegree);
educationalDegreesRouter.get(educationalDegrees.GET_EDUCATIONALDEGREES, controller.getEducationalDegrees);

export default educationalDegreesRouter;
