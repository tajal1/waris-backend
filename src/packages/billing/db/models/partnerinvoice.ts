'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    jobId: DataTypes.STRING,
    agencyId: DataTypes.INTEGER,
    partnerAccountAgencyId: DataTypes.INTEGER,
    partnerInvoiceUID: DataTypes.STRING,
    isDraft: DataTypes.BOOLEAN,
    reviewStatus: DataTypes.ENUM('ok', 'fix', 'unconfirmed'),
    issuanceDate: DataTypes.DATE,
    remarks: DataTypes.TEXT
};

module.exports = (sequelize: any, DataTypes: any) => {
    class PartnerInvoice extends Model {
        static associate(models: any) {
            PartnerInvoice.hasMany(models.PartnerInvoiceOperationBill, {
                as: 'partnerInvoiceOperationBills',
                sourceKey: 'id',
                foreignKey: 'partnerInvoiceId'
            });
        }

        public static getModelById(id: number, include?: any) {
            return PartnerInvoice.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return PartnerInvoice.findOne(query);
        }

        public static getModelCollection(query: any) {
            return PartnerInvoice.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.jobId) model.jobId = data.jobId;
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
            if (data.partnerInvoiceUID) model.partnerInvoiceUID = data.partnerInvoiceUID;
            if ('isDraft' in data) model.isDraft = data.isDraft;
            if (data.reviewStatus) model.reviewStatus = data.reviewStatus;
            if (data.issuanceDate) model.issuanceDate = data.issuanceDate;
            if (data.remarks) model.remarks = data.remarks;

            return PartnerInvoice.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.jobId) model.jobId = data.jobId;
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
            if (data.partnerInvoiceUID) model.partnerInvoiceUID = data.partnerInvoiceUID;
            if ('isDraft' in data) model.isDraft = data.isDraft;
            if (data.reviewStatus) model.reviewStatus = data.reviewStatus;
            if (data.issuanceDate) model.issuanceDate = data.issuanceDate;
            if (data.remarks) model.remarks = data.remarks;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return PartnerInvoice.destroy({ where, transaction });
        }
    }
    PartnerInvoice.init(Attributes, {
        sequelize,
        modelName: 'PartnerInvoice'
    });
    return PartnerInvoice;
};
