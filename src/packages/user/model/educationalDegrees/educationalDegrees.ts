const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class EducationalDegrees {
    public createEducationalDegree(req: any) {
        const data = { ...req.body, ...req.params };
        return db.EducationalDegree.createEducationalDegree(data);
    }
    public async updateEducationalDegree(req: any) {
        const model = await this.getEducationalDegree(req);
        if (model === null) return Promise.resolve(null);
        return db.EducationalDegree.updateEducationalDegree(model, req.body);
    }
    public async patchEducationalDegree(req: any) {
        const model = await this.getEducationalDegree(req);
        if (model === null) return Promise.resolve(null);
        return db.EducationalDegree.updateEducationalDegree(model, req.body);
    }
    public async getEducationalDegrees(req: any) {
        const query = await userQueryParser.parse(req);
        return db.EducationalDegree.getEducationalDegrees(query);
    }

    public async getEducationalDegree(req: any) {
        const query = await userQueryParser.parse(req);
        return db.EducationalDegree.getEducationalDegreeById(
            req?.params?.id,
            'include' in query ? query.include : null
        );
    }

    public deleteEducationalDegree(req: any) {
        return db.EducationalDegree.deleteEducationalDegree(req.params);
    }
}
