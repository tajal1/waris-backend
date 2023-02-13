'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    purchaseOrderId: DataTypes.INTEGER,
    name: DataTypes.STRING,
    unitPrice: DataTypes.FLOAT,
    quantity: DataTypes.INTEGER,
    unit: DataTypes.ENUM('subject', 'month', 'time', 'day'),
    isTaxed: DataTypes.BOOLEAN,
    taxRate: DataTypes.FLOAT,
    tax: DataTypes.FLOAT,
    price: DataTypes.FLOAT,
    remarks: DataTypes.STRING
};

module.exports = (sequelize: any, DataTypes: any) => {
    class PurchaseOrderItem extends Model {
        static associate(models: any) {
            PurchaseOrderItem.belongsTo(models.PurchaseOrder, {
                as: 'purchaseOrder'
            });
        }

        public static getModelById(id: number, include?: any) {
            return PurchaseOrderItem.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return PurchaseOrderItem.findOne(query);
        }

        public static getModelCollection(query: any) {
            return PurchaseOrderItem.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.purchaseOrderId) model.purchaseOrderId = +data.purchaseOrderId;
            if (data.name) model.name = data.name;
            if (data.unitPrice) model.unitPrice = +data.unitPrice;
            if (data.quantity) model.quantity = +data.quantity;
            if (data.unit) model.unit = data.unit;
            if ('isTaxed' in data) model.isTaxed = data.isTaxed;
            if (data.taxRate) model.taxRate = +data.taxRate;
            if (data.tax) model.tax = +data.tax;
            if (data.price) model.price = +data.price;
            if (data.remarks) model.remarks = data.remarks;

            return PurchaseOrderItem.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.purchaseOrderId) model.purchaseOrderId = +data.purchaseOrderId;
            if (data.name) model.name = data.name;
            if (data.unitPrice) model.unitPrice = +data.unitPrice;
            if (data.quantity) model.quantity = +data.quantity;
            if (data.unit) model.unit = data.unit;
            if ('isTaxed' in data) model.isTaxed = data.isTaxed;
            if (data.taxRate) model.taxRate = +data.taxRate;
            if (data.tax) model.tax = +data.tax;
            if (data.price) model.price = +data.price;
            if (data.remarks) model.remarks = data.remarks;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return PurchaseOrderItem.destroy({ where, transaction });
        }
    }
    PurchaseOrderItem.init(Attributes, {
        sequelize,
        modelName: 'PurchaseOrderItem'
    });
    return PurchaseOrderItem;
};
