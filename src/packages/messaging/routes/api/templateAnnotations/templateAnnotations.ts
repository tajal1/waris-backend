import { templateAnnotations } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const templateAnnotationsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/templateAnnotation/TemplateAnnotationsController');

templateAnnotationsRouter.get(templateAnnotations.GET_TEMPLATEANNOTATION, controller.getTemplateAnnotation);
templateAnnotationsRouter.put(templateAnnotations.PUT_TEMPLATEANNOTATION, controller.updateTemplateAnnotation);
templateAnnotationsRouter.post(templateAnnotations.POST_TEMPLATEANNOTATION, controller.createTemplateAnnotation);
templateAnnotationsRouter.patch(templateAnnotations.PATCH_TEMPLATEANNOTATION, controller.patchTemplateAnnotation);
templateAnnotationsRouter.delete(templateAnnotations.DELETE_TEMPLATEANNOTATION, controller.deleteTemplateAnnotation);
templateAnnotationsRouter.get(templateAnnotations.GET_TEMPLATEANNOTATIONS, controller.getTemplateAnnotations);

export default templateAnnotationsRouter;
