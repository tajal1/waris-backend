'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgencyClientContact extends Model {
        static associate(models) {
            AgencyClientContact.belongsTo(models.AgencyClient, {
                as: 'agencyClient',
                referenceKey: 'id',
                foreignKey: 'agencyClientId',
                onUpdate: 'true',
                onDelete: 'true'
            });
        }
    }
    AgencyClientContact.init(
        {
            agencyClientId: DataTypes.INTEGER,
            contactUId: DataTypes.STRING,
            firstName: DataTypes.STRING,
            lastName: DataTypes.BOOLEAN,
            department: DataTypes.STRING,
            extCollabId: DataTypes.STRING,
            email: DataTypes.STRING,
            phone: DataTypes.STRING,
            salesAgent: DataTypes.STRING,
            isRetired: DataTypes.BOOLEAN,
            authorAgentId: DataTypes.INTEGER,
            lastUpdateAgentId: DataTypes.STRING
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
        var model = {};
        if (data.agencyClientId) model.agencyClientId = data.agencyClientId;
        if (data.contactUId) model.contactUId = data.contactUId;
        if (data.firstName) model.firstName = data.firstName;
        if (data.lastName) model.lastName = data.lastName;
        if (data.department) model.department = data.department;
        if (data.extCollabId) model.extCollabId = data.extCollabId;
        if (data.email) model.email = data.email;
        if (data.phone) model.phone = data.phone;
        if (data.salesAgent) model.salesAgent = data.salesAgent;
        if (data.isRetired) model.isRetired = data.isRetired;
        if (data.authorAgentId) model.authorAgentId = data.authorAgentId;
        if (data.lastUpdateAgentId) model.lastUpdateAgentId = data.lastUpdateAgentId;

        return AgencyClientContact.create(model);
    };
    AgencyClientContact.updateAgencyClientContact = (model, data) => {
        if (data.agencyClientId) model.agencyClientId = data.agencyClientId;
        if (data.contactUId) model.contactUId = data.contactUId;
        if (data.firstName) model.firstName = data.firstName;
        if (data.lastName) model.lastName = data.lastName;
        if (data.department) model.department = data.department;
        if (data.extCollabId) model.extCollabId = data.extCollabId;
        if (data.email) model.email = data.email;
        if (data.phone) model.phone = data.phone;
        if (data.salesAgent) model.salesAgent = data.salesAgent;
        if (data.isRetired) model.isRetired = data.isRetired;
        if (data.authorAgentId) model.authorAgentId = data.authorAgentId;
        if (data.lastUpdateAgentId) model.lastUpdateAgentId = data.lastUpdateAgentId;

        return model.save();
    };
    AgencyClientContact.deleteAgencyClientContact = (where) => {
        return AgencyClientContact.destroy({ where });
    };
    return AgencyClientContact;
};
