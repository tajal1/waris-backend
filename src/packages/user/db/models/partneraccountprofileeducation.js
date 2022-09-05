'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PartnerAccountProfileEducation extends Model {
        static associate(models) {
            PartnerAccountProfileEducation.belongsTo(models.PartnerAccountProfile, {
                as: 'partnerAccountProfile'
            });
        }
    }
    PartnerAccountProfileEducation.init(
        {
            partnerAccountProfileId: DataTypes.INTEGER,
            degree: DataTypes.STRING,
            enrollmentYear: DataTypes.DATE,
            passingYear: DataTypes.DATE,
            school: DataTypes.STRING,
            department: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'PartnerAccountProfileEducation'
        }
    );
    PartnerAccountProfileEducation.getPartnerAccountProfileEducationById = (id, include = null) => {
        return PartnerAccountProfileEducation.findByPk(id, { include });
    };
    PartnerAccountProfileEducation.getPartnerAccountProfileEducation = (query) => {
        return PartnerAccountProfileEducation.findOne(query);
    };
    PartnerAccountProfileEducation.getPartnerAccountProfileEducations = (query) => {
        return PartnerAccountProfileEducation.findAndCountAll(query);
    };
    PartnerAccountProfileEducation.createPartnerAccountProfileEducation = (data) => {
        const model = {};
        if (data.partnerAccountProfileId) model.partnerAccountProfileId = +data.partnerAccountProfileId;
        if (data.degree) model.degree = data.degree;
        if (data.enrollmentYear) model.enrollmentYear = data.enrollmentYear;
        if (data.passingYear) model.passingYear = data.passingYear;
        if (data.school) model.school = data.school;
        if (data.department) model.department = data.department;

        return PartnerAccountProfileEducation.create(model);
    };
    PartnerAccountProfileEducation.updatePartnerAccountProfileEducation = (model, data) => {
        if (data.partnerAccountProfileId) model.partnerAccountProfileId = +data.partnerAccountProfileId;
        if (data.degree) model.degree = data.degree;
        if (data.enrollmentYear) model.enrollmentYear = data.enrollmentYear;
        if (data.passingYear) model.passingYear = data.passingYear;
        if (data.school) model.school = data.school;
        if (data.department) model.department = data.department;

        return model.save();
    };
    PartnerAccountProfileEducation.deletePartnerAccountProfileEducation = (where) => {
        return PartnerAccountProfileEducation.destroy({ where });
    };
    return PartnerAccountProfileEducation;
};
