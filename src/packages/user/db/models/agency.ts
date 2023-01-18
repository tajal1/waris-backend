'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    domain: DataTypes.STRING
};

module.exports = (sequelize: any, DataTypes: any) => {
    class Agency extends Model {
        static associate(models: any) {
            Agency.hasMany(models.PartnerAccountAgency, {
                as: 'partnerAccountAgencies',
                sourceKey: 'id',
                foreignKey: 'agencyId'
            });
            Agency.hasMany(models.PartnerAccountResumeAgency, {
                as: 'partnerAccountResumeAgencies',
                sourceKey: 'id',
                foreignKey: 'agencyId'
            });
            Agency.hasMany(models.AgencyClient, {
                as: 'agencyClients',
                sourceKey: 'id',
                foreignKey: 'agencyId'
            });
            Agency.hasMany(models.AgentAccountAgency, {
                as: 'agentAccountAgencies',
                sourceKey: 'id',
                foreignKey: 'agencyId'
            });
            Agency.hasMany(models.AgencyRolePermission, {
                as: 'agencyRolePermission',
                sourceKey: 'id',
                foreignKey: 'agencyId'
            });
            Agency.hasMany(models.AgencyHoliday, {
                as: 'agencyHolidays',
                sourceKey: 'id',
                foreignKey: 'agencyId'
            });
        }

        public static getModelById(id: number, include?: any) {
            return Agency.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return Agency.findOne(query);
        }

        public static getModelCollection(query: any) {
            return Agency.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.domain) model.domain = data.domain;

            return Agency.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.domain) model.domain = data.domain;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return Agency.destroy({ where, transaction });
        }
    }
    Agency.init(Attributes, {
        sequelize,
        modelName: 'Agency'
    });
    return Agency;
};
