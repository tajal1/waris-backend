'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    partnerAccountId: DataTypes.INTEGER,
    company: DataTypes.STRING,
    startDate: DataTypes.DATE,
    endDate: DataTypes.DATE,
    isStillWorking: DataTypes.BOOLEAN,
    jobTitle: DataTypes.STRING,
    contractType: DataTypes.STRING,
    agency: DataTypes.STRING
};

module.exports = (sequelize: any, DataTypes: any) => {
    class PartnerAccountExperience extends Model {
        static associate(models: any) {}

        public static getModelById(id: number, include?: any) {
            return PartnerAccountExperience.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return PartnerAccountExperience.findOne(query);
        }

        public static getModelCollection(query: any) {
            return PartnerAccountExperience.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
            if (data.company) model.company = data.company;
            if (data.startDate) model.startDate = data.startDate;
            if (data.endDate) model.endDate = data.endDate;
            if ('isStillWorking' in data) model.isStillWorking = data.isStillWorking;
            if (data.jobTitle) model.jobTitle = data.jobTitle;
            if (data.contractType) model.contractType = data.contractType;
            if (data.agency) model.agency = data.agency;

            return PartnerAccountExperience.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
            if (data.company) model.company = data.company;
            if (data.startDate) model.startDate = data.startDate;
            if (data.endDate) model.endDate = data.endDate;
            if ('isStillWorking' in data) model.isStillWorking = data.isStillWorking;
            if (data.jobTitle) model.jobTitle = data.jobTitle;
            if (data.contractType) model.contractType = data.contractType;
            if (data.agency) model.agency = data.agency;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return PartnerAccountExperience.destroy({ where, transaction });
        }
    }
    PartnerAccountExperience.init(Attributes, {
        sequelize,
        modelName: 'PartnerAccountExperience'
    });
    return PartnerAccountExperience;
};
