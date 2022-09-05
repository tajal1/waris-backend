import { agencyChangeLogs } from '../../routes/urls';
import { changeLogDetails } from '../../routes/urls';
import { changeLogAttributes } from '../../routes/urls';
//import-urls

import { postAgencyChangeLogValidator } from '../schemas/agencyChangeLog/postAgencyChangeLog';
import { putAgencyChangeLogValidator } from '../schemas/agencyChangeLog/putAgencyChangeLog';
import { patchAgencyChangeLogValidator } from '../schemas/agencyChangeLog/patchAgencyChangeLog';
import { postChangeLogDetailValidator } from '../schemas/changeLogDetail/postChangeLogDetail';
import { putChangeLogDetailValidator } from '../schemas/changeLogDetail/putChangeLogDetail';
import { patchChangeLogDetailValidator } from '../schemas/changeLogDetail/patchChangeLogDetail';
import { postChangeLogAttributeValidator } from '../schemas/changeLogAttribute/postChangeLogAttribute';
import { putChangeLogAttributeValidator } from '../schemas/changeLogAttribute/putChangeLogAttribute';
import { patchChangeLogAttributeValidator } from '../schemas/changeLogAttribute/patchChangeLogAttribute';
//import-schema

export const schemaConfig = {
    [`POST_${agencyChangeLogs.POST_AGENCYCHANGELOG}`]: postAgencyChangeLogValidator,
    [`PUT_${agencyChangeLogs.PUT_AGENCYCHANGELOG}`]: putAgencyChangeLogValidator,
    [`PATCH_${agencyChangeLogs.PATCH_AGENCYCHANGELOG}`]: patchAgencyChangeLogValidator,
    [`POST_${changeLogDetails.POST_CHANGELOGDETAIL}`]: postChangeLogDetailValidator,
    [`PUT_${changeLogDetails.PUT_CHANGELOGDETAIL}`]: putChangeLogDetailValidator,
    [`PATCH_${changeLogDetails.PATCH_CHANGELOGDETAIL}`]: patchChangeLogDetailValidator,
    [`POST_${changeLogAttributes.POST_CHANGELOGATTRIBUTE}`]: postChangeLogAttributeValidator,
    [`PUT_${changeLogAttributes.PUT_CHANGELOGATTRIBUTE}`]: putChangeLogAttributeValidator,
    [`PATCH_${changeLogAttributes.PATCH_CHANGELOGATTRIBUTE}`]: patchChangeLogAttributeValidator
    //import-path-configuration
};
