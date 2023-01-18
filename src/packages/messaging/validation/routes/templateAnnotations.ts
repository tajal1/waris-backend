import { templateAnnotations } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const templateAnnotationsValidationRouter: IRouter = NodeServer.server().router();

import { postTemplateAnnotationValidator } from '../schemas/postTemplateAnnotation';
import { putTemplateAnnotationValidator } from '../schemas/putTemplateAnnotation';
import { patchTemplateAnnotationValidator } from '../schemas/patchTemplateAnnotation';

templateAnnotationsValidationRouter.post(templateAnnotations.POST_TEMPLATEANNOTATION, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postTemplateAnnotationValidator)
);
templateAnnotationsValidationRouter.put(templateAnnotations.PUT_TEMPLATEANNOTATION, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putTemplateAnnotationValidator)
);
templateAnnotationsValidationRouter.patch(
    templateAnnotations.PATCH_TEMPLATEANNOTATION,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchTemplateAnnotationValidator)
);

export default templateAnnotationsValidationRouter;
