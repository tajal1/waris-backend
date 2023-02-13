'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    partnerId: DataTypes.INTEGER,
    password: DataTypes.STRING,
    salt: DataTypes.STRING,
    domain: DataTypes.STRING,
    lastLogin: DataTypes.BIGINT
};

module.exports = (sequelize: any, DataTypes: any) => {
    class PartnerAccount extends Model {
        static associate(models: any) {
            PartnerAccount.hasMany(models.PartnerAccountRole, {
                as: 'partnerAccountRoles',
                sourceKey: 'id',
                foreignKey: 'partnerAccountId'
            });
            PartnerAccount.hasMany(models.PartnerAccountJobFavorite, {
                as: 'partnerAccountJobFavorites',
                sourceKey: 'id',
                foreignKey: 'partnerAccountId'
            });
            PartnerAccount.hasMany(models.PartnerAccountAgency, {
                as: 'partnerAccountAgencies',
                sourceKey: 'id',
                foreignKey: 'partnerAccountId'
            });
            PartnerAccount.hasMany(models.PartnerAccountJob, {
                as: 'partnerAccountJobs',
                sourceKey: 'id',
                foreignKey: 'partnerAccountId'
            });
            PartnerAccount.belongsTo(models.Partner, {
                as: 'partner'
            });
        }

        public static getModelById(id: number, include?: any) {
            return PartnerAccount.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return PartnerAccount.findOne(query);
        }

        public static getModelCollection(query: any) {
            return PartnerAccount.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.partnerId) model.partnerId = +data.partnerId;
            if (data.password) model.password = data.password;
            if (data.salt) model.salt = data.salt;
            if (data.domain) model.domain = data.domain;
            if (data.lastLogin) model.lastLogin = +data.lastLogin;

            return PartnerAccount.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.partnerId) model.partnerId = +data.partnerId;
            if (data.password) model.password = data.password;
            if (data.salt) model.salt = data.salt;
            if (data.domain) model.domain = data.domain;
            if (data.lastLogin) model.lastLogin = +data.lastLogin;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return PartnerAccount.destroy({ where, transaction });
        }
    }
    PartnerAccount.init(Attributes, {
        defaultScope: {
            attributes: {
                exclude: ['password']
            }
        },
        scopes: {
            withPassword: {}
        },
        sequelize,
        modelName: 'PartnerAccount'
    });
    return PartnerAccount;
};
