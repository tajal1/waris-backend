import { annotations } from '../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const annotationsRouter: IRouter = NodeServer.server().router();
const controller = require('../../controller/AnnotationsController');

annotationsRouter.get(annotations.GET_ANNOTATION, controller.getAnnotation);
annotationsRouter.put(annotations.PUT_ANNOTATION, controller.updateAnnotation);
annotationsRouter.post(annotations.POST_ANNOTATION, controller.createAnnotation);
annotationsRouter.patch(annotations.PATCH_ANNOTATION, controller.patchAnnotation);
annotationsRouter.delete(annotations.DELETE_ANNOTATION, controller.deleteAnnotation);
annotationsRouter.get(annotations.GET_ANNOTATIONS, controller.getAnnotations);

export default annotationsRouter;
