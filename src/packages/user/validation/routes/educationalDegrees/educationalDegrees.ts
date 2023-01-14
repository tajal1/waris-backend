import { educationalDegrees } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const educationalDegreesValidationRouter: IRouter = NodeServer.server().router();

import { postEducationalDegreeValidator } from '../../schemas/educationalDegree/postEducationalDegree';
import { putEducationalDegreeValidator } from '../../schemas/educationalDegree/putEducationalDegree';
import { patchEducationalDegreeValidator } from '../../schemas/educationalDegree/patchEducationalDegree';

educationalDegreesValidationRouter.post(educationalDegrees.POST_EDUCATIONALDEGREE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postEducationalDegreeValidator)
);
educationalDegreesValidationRouter.put(educationalDegrees.PUT_EDUCATIONALDEGREE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putEducationalDegreeValidator)
);
educationalDegreesValidationRouter.patch(educationalDegrees.PATCH_EDUCATIONALDEGREE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchEducationalDegreeValidator)
);

export default educationalDegreesValidationRouter;
