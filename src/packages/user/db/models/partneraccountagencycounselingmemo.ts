'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    partnerAccountAgencyId: DataTypes.INTEGER,
    agentAccountAgencyId: DataTypes.INTEGER,
    note: DataTypes.TEXT,
    date: DataTypes.DATE
};

module.exports = (sequelize: any, DataTypes: any) => {
    class PartnerAccountAgencyCounselingMemo extends Model {
        static associate(models: any) {
            PartnerAccountAgencyCounselingMemo.belongsTo(models.PartnerAccountAgency, {
                as: 'partnerAccountAgency'
            });
            PartnerAccountAgencyCounselingMemo.belongsTo(models.AgentAccountAgency, {
                as: 'agentAccountAgency'
            });
        }

        public static getModelById(id: number, include?: any) {
            return PartnerAccountAgencyCounselingMemo.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return PartnerAccountAgencyCounselingMemo.findOne(query);
        }

        public static getModelCollection(query: any) {
            return PartnerAccountAgencyCounselingMemo.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.note) model.note = data.note;
            if (data.date) model.date = data.date;

            return PartnerAccountAgencyCounselingMemo.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.note) model.note = data.note;
            if (data.date) model.date = data.date;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return PartnerAccountAgencyCounselingMemo.destroy({ where, transaction });
        }
    }
    PartnerAccountAgencyCounselingMemo.init(Attributes, {
        sequelize,
        modelName: 'PartnerAccountAgencyCounselingMemo'
    });
    return PartnerAccountAgencyCounselingMemo;
};
