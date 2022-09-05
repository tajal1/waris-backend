'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgencyClientContact extends Model {
        static associate(models) {
            AgencyClientContact.belongsTo(models.AgencyClient, {
                as: 'agencyClient'
            });
            AgencyClientContact.hasMany(models.AgencyClientContactMemo, {
                as: 'agencyClientContactMemos',
                sourceKey: 'id',
                foreignKey: 'agencyClientContactId'
            });
        }
    }
    AgencyClientContact.init(
        {
            agencyClientId: DataTypes.INTEGER,
            contactUId: DataTypes.STRING,
            firstName: DataTypes.STRING,
            lastName: DataTypes.STRING,
            department: DataTypes.STRING,
            extCollabId: DataTypes.INTEGER,
            email: DataTypes.STRING,
            phone: DataTypes.STRING,
            salesAgent: DataTypes.STRING,
            isRetired: DataTypes.BOOLEAN,
            createdAt: DataTypes.DATE,
            authorAgentAccountAgencyId: DataTypes.INTEGER,
            updatedAt: DataTypes.DATE,
            authorAgentAccountAgencyId: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'AgencyClientContact'
        }
    );
    AgencyClientContact.getAgencyClientContactById = (id, include = null) => {
        return AgencyClientContact.findByPk(id, { include });
    };
    AgencyClientContact.getAgencyClientContact = (query) => {
        return AgencyClientContact.findOne(query);
    };
    AgencyClientContact.getAgencyClientContacts = (query) => {
        return AgencyClientContact.findAndCountAll(query);
    };
    AgencyClientContact.createAgencyClientContact = (data) => {
        const model = {};
        if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
        if (data.contactUId) model.contactUId = data.contactUId;
        if (data.firstName) model.firstName = data.firstName;
        if (data.lastName) model.lastName = data.lastName;
        if (data.department) model.department = data.department;
        if (data.extCollabId) model.extCollabId = +data.extCollabId;
        if (data.email) model.email = data.email;
        if (data.phone) model.phone = data.phone;
        if (data.salesAgent) model.salesAgent = data.salesAgent;
        if (data.isRetired) model.isRetired = data.isRetired;
        if (data.createdAt) model.createdAt = data.createdAt;
        if (data.authorAgentAccountAgencyId) model.authorAgentAccountAgencyId = +data.authorAgentAccountAgencyId;
        if (data.updatedAt) model.updatedAt = data.updatedAt;
        if (data.authorAgentAccountAgencyId) model.authorAgentAccountAgencyId = +data.authorAgentAccountAgencyId;

        return AgencyClientContact.create(model);
    };
    AgencyClientContact.updateAgencyClientContact = (model, data) => {
        if (data.agencyClientId) model.agencyClientId = +data.agencyClientId;
        if (data.contactUId) model.contactUId = data.contactUId;
        if (data.firstName) model.firstName = data.firstName;
        if (data.lastName) model.lastName = data.lastName;
        if (data.department) model.department = data.department;
        if (data.extCollabId) model.extCollabId = +data.extCollabId;
        if (data.email) model.email = data.email;
        if (data.phone) model.phone = data.phone;
        if (data.salesAgent) model.salesAgent = data.salesAgent;
        if (data.isRetired) model.isRetired = data.isRetired;
        if (data.createdAt) model.createdAt = data.createdAt;
        if (data.authorAgentAccountAgencyId) model.authorAgentAccountAgencyId = +data.authorAgentAccountAgencyId;
        if (data.updatedAt) model.updatedAt = data.updatedAt;
        if (data.authorAgentAccountAgencyId) model.authorAgentAccountAgencyId = +data.authorAgentAccountAgencyId;

        return model.save();
    };
    AgencyClientContact.deleteAgencyClientContact = (where) => {
        return AgencyClientContact.destroy({ where });
    };
    return AgencyClientContact;
};
