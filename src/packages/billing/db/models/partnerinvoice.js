'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PartnerInvoice extends Model {
        static associate(models) {
            PartnerInvoice.hasMany(models.PartnerInvoiceOperationBill, {
                as: 'partnerInvoiceOperationBills',
                sourceKey: 'id',
                foreignKey: 'partnerInvoiceId'
            });
        }
    }
    PartnerInvoice.init(
        {
            partnerAccountAgencyId: DataTypes.INTEGER,
            jobId: DataTypes.INTEGER,
            agencyId: DataTypes.INTEGER,
            issuanceDate: DataTypes.INTEGER.UNSIGNED,
            remarks: DataTypes.STRING,
            reviewStatus: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'PartnerInvoice'
        }
    );
    PartnerInvoice.getPartnerInvoiceById = (id, include = null) => {
        return PartnerInvoice.findByPk(id, { include });
    };
    PartnerInvoice.getPartnerInvoice = (query) => {
        return PartnerInvoice.findOne(query);
    };
    PartnerInvoice.getPartnerInvoices = (query) => {
        return PartnerInvoice.findAndCountAll(query);
    };
    PartnerInvoice.createPartnerInvoice = (data) => {
        const model = {};
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.jobId) model.jobId = +data.jobId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.issuanceDate) model.issuanceDate = +data.issuanceDate;
        if (data.remarks) model.remarks = data.remarks;
        if (data.reviewStatus) model.reviewStatus = data.reviewStatus;

        return PartnerInvoice.create(model);
    };
    PartnerInvoice.updatePartnerInvoice = (model, data) => {
        if (data.partnerAccountAgencyId) model.partnerAccountAgencyId = +data.partnerAccountAgencyId;
        if (data.reviewStatus) model.reviewStatus = data.reviewStatus;
        if (data.jobId) model.jobId = +data.jobId;
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.issuanceDate) model.issuanceDate = +data.issuanceDate;
        if (data.remarks) model.remarks = data.remarks;

        return model.save();
    };
    PartnerInvoice.deletePartnerInvoice = (where) => {
        return PartnerInvoice.destroy({ where });
    };
    return PartnerInvoice;
};
