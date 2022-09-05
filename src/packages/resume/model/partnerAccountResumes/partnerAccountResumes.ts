const db = require('../../db/models');
const resumeQueryParser = require('../../queryParser/queryParser');
export class PartnerAccountResumes {
    public createPartnerAccountResume(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PartnerAccountResume.createPartnerAccountResume(data);
    }
    public async updatePartnerAccountResume(req: any) {
        const model = await this.getPartnerAccountResume(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountResume.updatePartnerAccountResume(model, req.body);
    }
    public async patchPartnerAccountResume(req: any) {
        const model = await this.getPartnerAccountResume(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountResume.updatePartnerAccountResume(model, req.body);
    }
    public async getPartnerAccountResumes(req: any) {
        const query = await resumeQueryParser.parse(req);
        return db.PartnerAccountResume.getPartnerAccountResumes(query);
    }

    public async getPartnerAccountResume(req: any) {
        const query = await resumeQueryParser.parse(req);
        return db.PartnerAccountResume.getPartnerAccountResumeById(
            req?.params?.id,
            'include' in query ? query.include : null
        );
    }

    public deletePartnerAccountResume(req: any) {
        return db.PartnerAccountResume.deletePartnerAccountResume(req.params);
    }
}
