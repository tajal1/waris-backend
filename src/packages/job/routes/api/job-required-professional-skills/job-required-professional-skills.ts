import { jobRequiredProfessionalSkills } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const jobRequiredProfessionalSkillsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/jobRequiredProfessionalSkill/JobRequiredProfessionalSkillsController');
jobRequiredProfessionalSkillsRouter.post(
    jobRequiredProfessionalSkills.POST_JOBREQUIREDPROFESSIONALSKILL,
    controller.createJobRequiredProfessionalSkill
);
jobRequiredProfessionalSkillsRouter.put(
    jobRequiredProfessionalSkills.PUT_JOBREQUIREDPROFESSIONALSKILL,
    controller.updateJobRequiredProfessionalSkill
);
jobRequiredProfessionalSkillsRouter.patch(
    jobRequiredProfessionalSkills.PATCH_JOBREQUIREDPROFESSIONALSKILL,
    controller.patchJobRequiredProfessionalSkill
);
jobRequiredProfessionalSkillsRouter.get(
    jobRequiredProfessionalSkills.GET_JOBREQUIREDPROFESSIONALSKILLS,
    controller.getJobRequiredProfessionalSkills
);
jobRequiredProfessionalSkillsRouter.get(
    jobRequiredProfessionalSkills.GET_JOBREQUIREDPROFESSIONALSKILL,
    controller.getJobRequiredProfessionalSkill
);
jobRequiredProfessionalSkillsRouter.delete(
    jobRequiredProfessionalSkills.DELETE_JOBREQUIREDPROFESSIONALSKILL,
    controller.deleteJobRequiredProfessionalSkill
);

export default jobRequiredProfessionalSkillsRouter;
