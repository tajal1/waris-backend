const db = require('../../db/models');
const billingQueryParser = require('../../queryParser/queryParser');
export class Contracts {
    public createContract(req: any) {
        const data = { ...req.body, ...req.params };
        return db.Contract.createContract(data);
    }
    public async updateContract(req: any) {
        const model = await this.getContract(req);
        if (model === null) return Promise.resolve(null);
        return db.Contract.updateContract(model, req.body);
    }
    public async patchContract(req: any) {
        const model = await this.getContract(req);
        if (model === null) return Promise.resolve(null);
        return db.Contract.updateContract(model, req.body);
    }
    public async getContracts(req: any) {
        const query = await billingQueryParser.parse(req);
        return db.Contract.getContracts(query);
    }

    public async getContract(req: any) {
        const query = await billingQueryParser.parse(req);
        return db.Contract.getContractById(req?.params?.id, 'include' in query ? query.include : null);
    }

    public deleteContract(req: any) {
        return db.Contract.deleteContract(req.params);
    }
}
