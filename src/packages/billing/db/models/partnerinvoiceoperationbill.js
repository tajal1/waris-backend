'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PartnerInvoiceOperationBill extends Model {
        static associate(models) {
            PartnerInvoiceOperationBill.belongsTo(models.OperationBill, {
                as: 'operationBill'
            });
            PartnerInvoiceOperationBill.belongsTo(models.PartnerInvoice, {
                as: 'partnerInvoice'
            });
        }
    }
    PartnerInvoiceOperationBill.init(
        {
            partnerInvoiceId: DataTypes.INTEGER,
            operationBillId: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'PartnerInvoiceOperationBill'
        }
    );
    PartnerInvoiceOperationBill.getPartnerInvoiceOperationBillById = (id, include = null) => {
        return PartnerInvoiceOperationBill.findByPk(id, { include });
    };
    PartnerInvoiceOperationBill.getPartnerInvoiceOperationBill = (query) => {
        return PartnerInvoiceOperationBill.findOne(query);
    };
    PartnerInvoiceOperationBill.getPartnerInvoiceOperationBills = (query) => {
        return PartnerInvoiceOperationBill.findAndCountAll(query);
    };
    PartnerInvoiceOperationBill.createPartnerInvoiceOperationBill = (data) => {
        const model = {};
        if (data.partnerInvoiceId) model.partnerInvoiceId = +data.partnerInvoiceId;
        if (data.operationBillId) model.operationBillId = +data.operationBillId;

        return PartnerInvoiceOperationBill.create(model);
    };
    PartnerInvoiceOperationBill.updatePartnerInvoiceOperationBill = (model, data) => {
        if (data.partnerInvoiceId) model.partnerInvoiceId = +data.partnerInvoiceId;
        if (data.operationBillId) model.operationBillId = +data.operationBillId;

        return model.save();
    };
    PartnerInvoiceOperationBill.deletePartnerInvoiceOperationBill = (where) => {
        return PartnerInvoiceOperationBill.destroy({ where });
    };
    return PartnerInvoiceOperationBill;
};
