'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    partnerInvoiceId: DataTypes.INTEGER,
    operationBillId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class PartnerInvoiceOperationBill extends Model {
        static associate(models: any) {
            PartnerInvoiceOperationBill.belongsTo(models.OperationBill, {
                as: 'operationBill'
            });
            PartnerInvoiceOperationBill.belongsTo(models.PartnerInvoice, {
                as: 'partnerInvoice'
            });
        }

        public static getModelById(id: number, include?: any) {
            return PartnerInvoiceOperationBill.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return PartnerInvoiceOperationBill.findOne(query);
        }

        public static getModelCollection(query: any) {
            return PartnerInvoiceOperationBill.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.partnerInvoiceId) model.partnerInvoiceId = +data.partnerInvoiceId;
            if (data.operationBillId) model.operationBillId = +data.operationBillId;

            return PartnerInvoiceOperationBill.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.partnerInvoiceId) model.partnerInvoiceId = +data.partnerInvoiceId;
            if (data.operationBillId) model.operationBillId = +data.operationBillId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return PartnerInvoiceOperationBill.destroy({ where, transaction });
        }
    }
    PartnerInvoiceOperationBill.init(Attributes, {
        sequelize,
        modelName: 'PartnerInvoiceOperationBill'
    });
    return PartnerInvoiceOperationBill;
};
