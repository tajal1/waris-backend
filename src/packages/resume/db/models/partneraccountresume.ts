'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    partnerAccountId: DataTypes.INTEGER,
    fileName: DataTypes.STRING,
    tags: DataTypes.JSON,
    type: DataTypes.ENUM('RESUME', 'CV'),
    uploadDate: DataTypes.DATE,
    fileURL: DataTypes.TEXT
};

module.exports = (sequelize: any, DataTypes: any) => {
    class PartnerAccountResume extends Model {
        static associate(models: any) {}

        public static getModelById(id: number, include?: any) {
            return PartnerAccountResume.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return PartnerAccountResume.findOne(query);
        }

        public static getModelCollection(query: any) {
            return PartnerAccountResume.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
            if (data.fileName) model.fileName = data.fileName;
            if (data.tags) model.tags = data.tags;
            if (data.type) model.type = data.type;
            if (data.uploadDate) model.uploadDate = data.uploadDate;
            if (data.fileURL) model.fileURL = data.fileURL;

            return PartnerAccountResume.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.partnerAccountId) model.partnerAccountId = +data.partnerAccountId;
            if (data.fileName) model.fileName = data.fileName;
            if (data.tags) model.tags = data.tags;
            if (data.type) model.type = data.type;
            if (data.uploadDate) model.uploadDate = data.uploadDate;
            if (data.fileURL) model.fileURL = data.fileURL;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return PartnerAccountResume.destroy({ where, transaction });
        }
    }
    PartnerAccountResume.init(Attributes, {
        sequelize,
        modelName: 'PartnerAccountResume'
    });
    return PartnerAccountResume;
};
