import { jobs } from '../../routes/urls';
//import-urls

import { postJobValidator } from '../schemas/job/postJob';
import { putJobValidator } from '../schemas/job/putJob';
import { patchJobValidator } from '../schemas/job/patchJob';
//import-schema

export const schemaConfig = {
    [`POST_${jobs.POST_JOB}`]: postJobValidator,
    [`PUT_${jobs.PUT_JOB}`]: putJobValidator,
    [`PATCH_${jobs.PATCH_JOB}`]: patchJobValidator
    //import-path-configuration
};
