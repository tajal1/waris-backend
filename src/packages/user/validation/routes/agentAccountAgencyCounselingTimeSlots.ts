import { agentAccountAgencyCounselingTimeSlots } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountAgencyCounselingTimeSlotsValidationRouter: IRouter = NodeServer.server().router();

import { postAgentAccountAgencyCounselingTimeSlotValidator } from '../schemas/postAgentAccountAgencyCounselingTimeSlot';
import { putAgentAccountAgencyCounselingTimeSlotValidator } from '../schemas/putAgentAccountAgencyCounselingTimeSlot';
import { patchAgentAccountAgencyCounselingTimeSlotValidator } from '../schemas/patchAgentAccountAgencyCounselingTimeSlot';

agentAccountAgencyCounselingTimeSlotsValidationRouter.post(
    agentAccountAgencyCounselingTimeSlots.POST_AGENTACCOUNTAGENCYCOUNSELINGTIMESLOT,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, postAgentAccountAgencyCounselingTimeSlotValidator)
);
agentAccountAgencyCounselingTimeSlotsValidationRouter.put(
    agentAccountAgencyCounselingTimeSlots.PUT_AGENTACCOUNTAGENCYCOUNSELINGTIMESLOT,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, putAgentAccountAgencyCounselingTimeSlotValidator)
);
agentAccountAgencyCounselingTimeSlotsValidationRouter.patch(
    agentAccountAgencyCounselingTimeSlots.PATCH_AGENTACCOUNTAGENCYCOUNSELINGTIMESLOT,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, patchAgentAccountAgencyCounselingTimeSlotValidator)
);

export default agentAccountAgencyCounselingTimeSlotsValidationRouter;
