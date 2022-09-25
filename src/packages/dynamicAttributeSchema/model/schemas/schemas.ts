export class Schemas {
    public createSchema(req: any) {
        const data = { ...req.body, ...req.params };
        // return db.Schema.createSchema(data);
        return new Promise((resolved, reject) => {
            setTimeout(() => resolved(data), 0);
        });
    }

    public async updateSchema(req: any) {
        const model = await this.getSchema(req);
        if (model === null) return Promise.resolve(null);
        // return db.Schema.updateSchema(model, req.body);
        return new Promise((resolved, reject) => {
            setTimeout(() => resolved(req?.body), 0);
        });
    }

    public async patchSchema(req: any) {
        const model = await this.getSchema(req);
        if (model === null) return Promise.resolve(null);
        // return db.Schema.updateSchema(model, req.body);
        return new Promise((resolved, reject) => {
            setTimeout(() => resolved(req?.body), 0);
        });
    }

    public async getSchemas(req: any) {
        // const query = await schemaQueryParser.parse(req);
        // return db.Schema.getSchemas(query);
        return new Promise((resolved, reject) => {
            setTimeout(() => resolved([]), 0);
        });
    }

    public async getSchema(req: any) {
        // const query = await schemaQueryParser.parse(req);
        // return db.Schema.getSchema(req?.params?.id, 'include' in query ? query.include : null);
        return new Promise((resolved, reject) => {
            setTimeout(() => resolved(null), 0);
        });
    }

    public deleteSchema(req: any) {
        // return db.Schema.deleteSchema(req.params);
        return new Promise((resolved, reject) => {
            setTimeout(() => resolved(null), 0);
        });
    }
}
