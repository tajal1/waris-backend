import { agencyHolidays } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyHolidaysValidationRouter: IRouter = NodeServer.server().router();

import { postAgencyHolidayValidator } from '../../schemas/agencyHoliday/postAgencyHoliday';
import { putAgencyHolidayValidator } from '../../schemas/agencyHoliday/putAgencyHoliday';
import { patchAgencyHolidayValidator } from '../../schemas/agencyHoliday/patchAgencyHoliday';

agencyHolidaysValidationRouter.post(agencyHolidays.POST_AGENCYHOLIDAY, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postAgencyHolidayValidator)
);
agencyHolidaysValidationRouter.put(agencyHolidays.PUT_AGENCYHOLIDAY, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putAgencyHolidayValidator)
);
agencyHolidaysValidationRouter.patch(agencyHolidays.PATCH_AGENCYHOLIDAY, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchAgencyHolidayValidator)
);

export default agencyHolidaysValidationRouter;
