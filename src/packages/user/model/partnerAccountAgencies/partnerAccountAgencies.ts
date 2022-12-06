import { partnerDetail } from '../../db/documents/models/PartnerDetail';

const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
const mongooseTransform = require('lib-transform-to-mongoose-query');

export class PartnerAccountAgencies {
    public createPartnerAccountAgency(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PartnerAccountAgency.createPartnerAccountAgency(data);
    }
    public async updatePartnerAccountAgency(req: any) {
        const model = await this.getPartnerAccountAgency(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountAgency.updatePartnerAccountAgency(model, req.body);
    }
    public async patchPartnerAccountAgency(req: any) {
        const model = await this.getPartnerAccountAgency(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountAgency.updatePartnerAccountAgency(model, req.body);
    }
    public async getPartnerAccountAgencies(req: any) {
        const query = await userQueryParser.parse(req);

        // TODO: set in static config
        const noSqlModels = {
            PartnerDetailsDoc: (query: any) => partnerDetail.getPartnerDetail(query)
        };

        const noSqlTransformed = await mongooseTransform.transform(query, noSqlModels);
        query.where = { ...query.where, ...req.params };
        let models = await db.PartnerAccountAgency.getPartnerAccountAgencies(query);

        if (Object.keys(noSqlTransformed).length > 0) {
            models = JSON.parse(JSON.stringify(models));
            const outerLoopLength = models?.rows?.length;
            const data: any = { count: 0, rows: [] };

            for (let i = 0; i < outerLoopLength; i++) {
                const innerLoopLength = models?.rows[i]?.agency?.partnerAccountAgencyDetailedProfiles?.length;
                let counter = 0;

                for (let index = 0; index < innerLoopLength; index++) {
                    const { noSQLId } = models?.rows[i]?.agency?.partnerAccountAgencyDetailedProfiles[index];
                    const noSqlData = await noSqlTransformed.modelFunction({
                        _id: noSQLId,
                        ...noSqlTransformed.query
                    });

                    if (noSqlData !== null) {
                        data.rows[data.count] = { ...models.rows[i] };
                        data.rows[data.count].agency.partnerAccountAgencyDetailedProfiles[index] = {
                            ...data.rows[data.count].agency.partnerAccountAgencyDetailedProfiles[index],
                            [noSqlTransformed.as]: noSqlData
                        };
                        counter++;
                    }
                }

                if (counter) {
                    data.count += 1;
                }
            }

            return data;
        }

        return models;
    }

    public async getPartnerAccountAgency(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };

        // TODO: set in static config
        const noSqlModels = {
            PartnerDetailsDoc: (query: any) => partnerDetail.getPartnerDetail(query)
        };

        const noSqlTransformed = await mongooseTransform.transform(query, noSqlModels);
        let model = await db.PartnerAccountAgency.getPartnerAccountAgency(query);
        if (model === null) return Promise.resolve(null);

        if (Object.keys(noSqlTransformed).length > 0) {
            model = JSON.parse(JSON.stringify(model));

            const { length } = model?.agency?.partnerAccountAgencyDetailedProfiles;

            for (let index = 0; index < length; index++) {
                const { noSQLId } = model?.agency?.partnerAccountAgencyDetailedProfiles[index];
                const noSqlData = await noSqlTransformed.modelFunction({
                    _id: noSQLId,
                    ...noSqlTransformed.query
                });

                if (!noSqlData) {
                    return Promise.resolve(null);
                }

                model.agency.partnerAccountAgencyDetailedProfiles[index] = {
                    ...model?.agency?.partnerAccountAgencyDetailedProfiles[index],
                    [noSqlTransformed.as]: noSqlData
                };
            }
        }

        return model;
    }

    public deletePartnerAccountAgency(req: any) {
        return db.PartnerAccountAgency.deletePartnerAccountAgency(req.params);
    }
}
