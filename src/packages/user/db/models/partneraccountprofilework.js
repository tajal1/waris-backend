'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PartnerAccountProfileWork extends Model {
        static associate(models) {
            PartnerAccountProfileWork.belongsTo(models.PartnerAccountProfile, {
                as: 'partnerAccountProfile'
            });
        }
    }
    PartnerAccountProfileWork.init(
        {
            partnerAccountProfileId: DataTypes.INTEGER,
            joiningDate: DataTypes.DATE,
            leavingDate: DataTypes.DATE,
            company: DataTypes.STRING,
            position: DataTypes.INTEGER,
            overview: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'PartnerAccountProfileWork'
        }
    );
    PartnerAccountProfileWork.getPartnerAccountProfileWorkById = (id, include = null) => {
        return PartnerAccountProfileWork.findByPk(id, { include });
    };
    PartnerAccountProfileWork.getPartnerAccountProfileWork = (query) => {
        return PartnerAccountProfileWork.findOne(query);
    };
    PartnerAccountProfileWork.getPartnerAccountProfileWorks = (query) => {
        return PartnerAccountProfileWork.findAndCountAll(query);
    };
    PartnerAccountProfileWork.createPartnerAccountProfileWork = (data) => {
        const model = {};
        if (data.partnerAccountProfileId) model.partnerAccountProfileId = +data.partnerAccountProfileId;
        if (data.joiningDate) model.joiningDate = data.joiningDate;
        if (data.leavingDate) model.leavingDate = data.leavingDate;
        if (data.company) model.company = data.company;
        if (data.position) model.position = +data.position;
        if (data.overview) model.overview = data.overview;

        return PartnerAccountProfileWork.create(model);
    };
    PartnerAccountProfileWork.updatePartnerAccountProfileWork = (model, data) => {
        if (data.partnerAccountProfileId) model.partnerAccountProfileId = +data.partnerAccountProfileId;
        if (data.joiningDate) model.joiningDate = data.joiningDate;
        if (data.leavingDate) model.leavingDate = data.leavingDate;
        if (data.company) model.company = data.company;
        if (data.position) model.position = +data.position;
        if (data.overview) model.overview = data.overview;

        return model.save();
    };
    PartnerAccountProfileWork.deletePartnerAccountProfileWork = (where) => {
        return PartnerAccountProfileWork.destroy({ where });
    };
    return PartnerAccountProfileWork;
};
