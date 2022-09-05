'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PartnerAccountResume extends Model {
        static associate(models) {}
    }
    PartnerAccountResume.init(
        {
            partnerAccountId: DataTypes.INTEGER,
            fileName: DataTypes.STRING,
            tags: DataTypes.STRING,
            type: DataTypes.STRING,
            uploadDate: DataTypes.DATE,
            fileURL: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'PartnerAccountResume'
        }
    );
    PartnerAccountResume.getPartnerAccountResumeById = (id, include = null) => {
        return PartnerAccountResume.findByPk(id, { include });
    };
    PartnerAccountResume.getPartnerAccountResume = (query) => {
        return PartnerAccountResume.findOne(query);
    };
    PartnerAccountResume.getPartnerAccountResumes = (query) => {
        return PartnerAccountResume.findAndCountAll(query);
    };
    PartnerAccountResume.createPartnerAccountResume = (data) => {
        const model = {};
        if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
        if (data.fileName) model.fileName = data.fileName;
        if (data.tags) model.tags = data.tags;
        if (data.type) model.type = data.type;
        if (data.uploadDate) model.uploadDate = data.uploadDate;
        if (data.fileURL) model.fileURL = data.fileURL;

        return PartnerAccountResume.create(model);
    };
    PartnerAccountResume.updatePartnerAccountResume = (model, data) => {
        if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
        if (data.fileName) model.fileName = data.fileName;
        if (data.tags) model.tags = data.tags;
        if (data.type) model.type = data.type;
        if (data.uploadDate) model.uploadDate = data.uploadDate;
        if (data.fileURL) model.fileURL = data.fileURL;

        return model.save();
    };
    PartnerAccountResume.deletePartnerAccountResume = (where) => {
        return PartnerAccountResume.destroy({ where });
    };
    return PartnerAccountResume;
};
