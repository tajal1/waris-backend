import { annotations } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const annotationsValidationRouter: IRouter = NodeServer.server().router();

import { postAnnotationValidator } from '../schemas/postAnnotation';
import { putAnnotationValidator } from '../schemas/putAnnotation';
import { patchAnnotationValidator } from '../schemas/patchAnnotation';

annotationsValidationRouter.post(annotations.POST_ANNOTATION, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postAnnotationValidator)
);
annotationsValidationRouter.put(annotations.PUT_ANNOTATION, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putAnnotationValidator)
);
annotationsValidationRouter.patch(annotations.PATCH_ANNOTATION, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchAnnotationValidator)
);

export default annotationsValidationRouter;
