'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agencyClientContactId: DataTypes.INTEGER,
    agentAccountAgencyId: DataTypes.INTEGER,
    timestamp: DataTypes.DATE,
    remarks: DataTypes.TEXT
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgencyClientContactMemo extends Model {
        static associate(models: any) {
            AgencyClientContactMemo.belongsTo(models.AgencyClientContact, {
                as: 'agencyClientContact'
            });
            AgencyClientContactMemo.belongsTo(models.AgentAccountAgency, {
                as: 'agentAccountAgency'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgencyClientContactMemo.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgencyClientContactMemo.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgencyClientContactMemo.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agencyClientContactId) model.agencyClientContactId = +data.agencyClientContactId;
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.timestamp) model.timestamp = data.timestamp;
            if (data.remarks) model.remarks = data.remarks;

            return AgencyClientContactMemo.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agencyClientContactId) model.agencyClientContactId = +data.agencyClientContactId;
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.timestamp) model.timestamp = data.timestamp;
            if (data.remarks) model.remarks = data.remarks;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgencyClientContactMemo.destroy({ where, transaction });
        }
    }
    AgencyClientContactMemo.init(Attributes, {
        sequelize,
        modelName: 'AgencyClientContactMemo'
    });
    return AgencyClientContactMemo;
};
