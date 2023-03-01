'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agencyId: DataTypes.INTEGER,
    name: DataTypes.STRING,
    tag: DataTypes.STRING,
    isDefault: DataTypes.BOOLEAN,
    status: DataTypes.ENUM('active', 'inactive'),
    msgTitle: DataTypes.TEXT,
    msgBody: DataTypes.TEXT,
    authorAgentAccountAgencyId: DataTypes.INTEGER,
    lastUpdateAgentAccountAgencyId: DataTypes.INTEGER
};

module.exports = (sequelize: any, DataTypes: any) => {
    class Template extends Model {
        static associate(models: any) {
            Template.hasMany(models.TemplateAccessRole, {
                as: 'templateAccessRoles',
                sourceKey: 'id',
                foreignKey: 'templateId'
            });
            Template.hasMany(models.TemplateAnnotation, {
                as: 'templateAnnotations',
                sourceKey: 'id',
                foreignKey: 'templateId'
            });
        }

        public static getModelById(id: number, include?: any) {
            return Template.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return Template.findOne(query);
        }

        public static getModelCollection(query: any) {
            return Template.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.name) model.name = data.name;
            if (data.tag) model.tag = data.tag;
            if ('isDefault' in data) model.isDefault = data.isDefault;
            if (data.status) model.status = data.status;
            if (data.msgTitle) model.msgTitle = data.msgTitle;
            if (data.msgBody) model.msgBody = data.msgBody;
            if (data.authorAgentAccountAgencyId) model.authorAgentAccountAgencyId = +data.authorAgentAccountAgencyId;
            if (data.lastUpdateAgentAccountAgencyId)
                model.lastUpdateAgentAccountAgencyId = +data.lastUpdateAgentAccountAgencyId;

            return Template.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.name) model.name = data.name;
            if (data.tag) model.tag = data.tag;
            if ('isDefault' in data) model.isDefault = data.isDefault;
            if (data.status) model.status = data.status;
            if (data.msgTitle) model.msgTitle = data.msgTitle;
            if (data.msgBody) model.msgBody = data.msgBody;
            if (data.authorAgentAccountAgencyId) model.authorAgentAccountAgencyId = +data.authorAgentAccountAgencyId;
            if (data.lastUpdateAgentAccountAgencyId)
                model.lastUpdateAgentAccountAgencyId = +data.lastUpdateAgentAccountAgencyId;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return Template.destroy({ where, transaction });
        }
    }
    Template.init(Attributes, {
        sequelize,
        modelName: 'Template'
    });
    return Template;
};
