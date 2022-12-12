const db = require('../../db/models');
const jobQueryParser = require('../../queryParser/queryParser');
export class JobActionSettingPermissionAgencyRoles {
    public createJobActionSettingPermissionAgencyRole(req: any) {
        const data = { ...req.body, ...req.params };
        return db.JobActionSettingPermissionAgencyRole.createJobActionSettingPermissionAgencyRole(data);
    }
    public async updateJobActionSettingPermissionAgencyRole(req: any) {
        const model = await this.getJobActionSettingPermissionAgencyRole(req);
        if (model === null) return Promise.resolve(null);
        return db.JobActionSettingPermissionAgencyRole.updateJobActionSettingPermissionAgencyRole(model, req.body);
    }
    public async patchJobActionSettingPermissionAgencyRole(req: any) {
        const model = await this.getJobActionSettingPermissionAgencyRole(req);
        if (model === null) return Promise.resolve(null);
        return db.JobActionSettingPermissionAgencyRole.updateJobActionSettingPermissionAgencyRole(model, req.body);
    }
    public async getJobActionSettingPermissionAgencyRoles(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.JobActionSettingPermissionAgencyRole.getJobActionSettingPermissionAgencyRoles(query);
    }

    public async getJobActionSettingPermissionAgencyRole(req: any) {
        const query = await jobQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.JobActionSettingPermissionAgencyRole.getJobActionSettingPermissionAgencyRole(query);
    }

    public deleteJobActionSettingPermissionAgencyRole(req: any) {
        return db.JobActionSettingPermissionAgencyRole.deleteJobActionSettingPermissionAgencyRole(req.params);
    }
}
