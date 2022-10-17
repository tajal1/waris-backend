'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class AgencyCompanySetting extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            AgencyCompanySetting.belongsTo(models.Agency, {
                as: 'agency'
            });
        }
    }
    AgencyCompanySetting.init(
        {
            agencyId: DataTypes.INTEGER,
            noSqlId: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'AgencyCompanySetting'
        }
    );
    AgencyCompanySetting.getAgencyCompanySettingById = (id, include = null) => {
        return AgencyCompanySetting.findByPk(id, { include });
    };
    AgencyCompanySetting.getAgencyCompanySetting = (query) => {
        return AgencyCompanySetting.findOne(query);
    };
    AgencyCompanySetting.getAgencyCompanySettings = (query) => {
        return AgencyCompanySetting.findAndCountAll(query);
    };
    AgencyCompanySetting.createAgencyCompanySetting = (data) => {
        const model = {};
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.noSqlId) model.noSqlId = data.noSqlId;

        return AgencyCompanySetting.create(model);
    };
    AgencyCompanySetting.updateAgencyCompanySetting = (model, data) => {
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.noSqlId) model.noSqlId = data.noSqlId;

        return model.save();
    };
    AgencyCompanySetting.deleteAgencyCompanySetting = (where) => {
        return AgencyCompanySetting.destroy({ where });
    };
    return AgencyCompanySetting;
};
