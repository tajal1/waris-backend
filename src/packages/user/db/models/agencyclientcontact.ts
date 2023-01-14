'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agencyClientId: DataTypes.INTEGER,
    salesAgentAccountAgencyId: DataTypes.INTEGER,
    contactUId: DataTypes.STRING,
    firstName: DataTypes.STRING,
    lastName: DataTypes.STRING,
    department: DataTypes.STRING,
    position: DataTypes.STRING,
    extCollabId: DataTypes.INTEGER,
    email: DataTypes.STRING,
    phone: DataTypes.STRING,
    isRetired: DataTypes.BOOLEAN,
    createdAt: DataTypes.DATE,
    authorAgentAccountAgencyId: DataTypes.INTEGER,
    updatedAt: DataTypes.DATE,
    lastUpdateAgentAccountAgencyId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgencyClientContact extends Model {
        static associate(models: any) {
            AgencyClientContact.hasMany(models.AgencyClientContactMemo, {
                as: 'agencyClientContactMemos',
                sourceKey: 'id',
                foreignKey: 'agencyClientContactId'
            });
            AgencyClientContact.belongsTo(models.AgencyClient, {
                as: 'agencyClient'
            });
            AgencyClientContact.belongsTo(models.AgentAccountAgency, {
                as: 'salesAgentAccountAgency'
            });
            AgencyClientContact.belongsTo(models.AgentAccountAgency, {
                as: 'authorAgentAccountAgency'
            });
            AgencyClientContact.belongsTo(models.AgentAccountAgency, {
                as: 'lastUpdateAgentAccountAgency'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgencyClientContact.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgencyClientContact.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgencyClientContact.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
            if (data.salesAgentAccountAgencyId) model.salesAgentAccountAgencyId = +data.salesAgentAccountAgencyId;
            if (data.contactUId) model.contactUId = data.contactUId;
            if (data.firstName) model.firstName = data.firstName;
            if (data.lastName) model.lastName = data.lastName;
            if (data.department) model.department = data.department;
            if (data.position) model.position = data.position;
            if (data.extCollabId) model.extCollabId = +data.extCollabId;
            if (data.email) model.email = data.email;
            if (data.phone) model.phone = data.phone;
            if ('isRetired' in data) model.isRetired = data.isRetired;
            if (data.createdAt) model.createdAt = data.createdAt;
            if (data.authorAgentAccountAgencyId) model.authorAgentAccountAgencyId = +data.authorAgentAccountAgencyId;
            if (data.updatedAt) model.updatedAt = data.updatedAt;
            if (data.lastUpdateAgentAccountAgencyId)
                model.lastUpdateAgentAccountAgencyId = +data.lastUpdateAgentAccountAgencyId;

            return AgencyClientContact.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
            if (data.salesAgentAccountAgencyId) model.salesAgentAccountAgencyId = +data.salesAgentAccountAgencyId;
            if (data.contactUId) model.contactUId = data.contactUId;
            if (data.firstName) model.firstName = data.firstName;
            if (data.lastName) model.lastName = data.lastName;
            if (data.department) model.department = data.department;
            if (data.position) model.position = data.position;
            if (data.extCollabId) model.extCollabId = +data.extCollabId;
            if (data.email) model.email = data.email;
            if (data.phone) model.phone = data.phone;
            if ('isRetired' in data) model.isRetired = data.isRetired;
            if (data.createdAt) model.createdAt = data.createdAt;
            if (data.authorAgentAccountAgencyId) model.authorAgentAccountAgencyId = +data.authorAgentAccountAgencyId;
            if (data.updatedAt) model.updatedAt = data.updatedAt;
            if (data.lastUpdateAgentAccountAgencyId)
                model.lastUpdateAgentAccountAgencyId = +data.lastUpdateAgentAccountAgencyId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgencyClientContact.destroy({ where, transaction });
        }
    }
    AgencyClientContact.init(Attributes, {
        sequelize,
        modelName: 'AgencyClientContact'
    });
    return AgencyClientContact;
};
