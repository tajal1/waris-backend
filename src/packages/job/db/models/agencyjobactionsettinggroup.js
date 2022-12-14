'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgencyJobActionSettingGroup extends Model {
        static associate(models) {
            AgencyJobActionSettingGroup.hasOne(models.AgencyJobActionSetting, {
                as: 'agencyJobActionSetting',
                sourceKey: 'id',
                foreignKey: 'agencyJobActionSettingGroupId'
            });
        }
    }
    AgencyJobActionSettingGroup.init(
        {
            agencyId: DataTypes.INTEGER,
            name: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'AgencyJobActionSettingGroup'
        }
    );
    AgencyJobActionSettingGroup.getAgencyJobActionSettingGroupById = (id, include = null) => {
        return AgencyJobActionSettingGroup.findByPk(id, { include });
    };
    AgencyJobActionSettingGroup.getAgencyJobActionSettingGroup = (query) => {
        return AgencyJobActionSettingGroup.findOne(query);
    };
    AgencyJobActionSettingGroup.getAgencyJobActionSettingGroups = (query) => {
        return AgencyJobActionSettingGroup.findAndCountAll(query);
    };
    AgencyJobActionSettingGroup.createAgencyJobActionSettingGroup = (data) => {
        const model = {};
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.name) model.name = data.name;

        return AgencyJobActionSettingGroup.create(model);
    };
    AgencyJobActionSettingGroup.updateAgencyJobActionSettingGroup = (model, data) => {
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.name) model.name = data.name;

        return model.save();
    };
    AgencyJobActionSettingGroup.deleteAgencyJobActionSettingGroup = (where) => {
        return AgencyJobActionSettingGroup.destroy({ where });
    };
    return AgencyJobActionSettingGroup;
};
