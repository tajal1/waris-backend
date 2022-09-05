'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PartnerAccountRole extends Model {
        static associate(models) {
            PartnerAccountRole.belongsTo(models.Role, {
                as: 'Role'
            });
            PartnerAccountRole.belongsTo(models.PartnerAccount, {
                as: 'partnerAccount'
            });
        }
    }
    PartnerAccountRole.init(
        {
            partnerAccountId: DataTypes.INTEGER,
            roleId: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'PartnerAccountRole'
        }
    );
    PartnerAccountRole.getPartnerAccountRoleById = (id, include = null) => {
        return PartnerAccountRole.findByPk(id, { include });
    };
    PartnerAccountRole.getPartnerAccountRole = (query) => {
        return PartnerAccountRole.findOne(query);
    };
    PartnerAccountRole.getPartnerAccountRoles = (query) => {
        return PartnerAccountRole.findAndCountAll(query);
    };
    PartnerAccountRole.createPartnerAccountRole = (data) => {
        const model = {};
        if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
        if (data.roleId) model.roleId = +data.roleId;

        return PartnerAccountRole.create(model);
    };
    PartnerAccountRole.updatePartnerAccountRole = (model, data) => {
        if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
        if (data.roleId) model.roleId = +data.roleId;

        return model.save();
    };
    PartnerAccountRole.deletePartnerAccountRole = (where) => {
        return PartnerAccountRole.destroy({ where });
    };
    return PartnerAccountRole;
};
