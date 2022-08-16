'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PartnerAccountProfile extends Model {
        static associate(models) {
            PartnerAccountProfile.belongsTo(models.PartnerAccount, {
                as: 'partnerAccount',
                referenceKey: 'id',
                foreignKey: 'partnerAccountId'
            });
        }
    }
    PartnerAccountProfile.init(
        {
            partnerAccountId: DataTypes.INTEGER,
            firstName: DataTypes.STRING,
            lastName: DataTypes.STRING,
            firstNameFurigana: DataTypes.STRING,
            lastNameFurigana: DataTypes.STRING,
            corporateName: DataTypes.STRING,
            dateOfBirth: DataTypes.DATE,
            sex: DataTypes.STRING,
            zipCode: DataTypes.STRING,
            prefecture: DataTypes.STRING,
            address: DataTypes.STRING,
            nearestStation: DataTypes.STRING,
            phone: DataTypes.STRING,
            profileImageURL: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'PartnerAccountProfile'
        }
    );
    PartnerAccountProfile.getPartnerAccountProfileById = (id, include = null) => {
        return PartnerAccountProfile.findByPk(id, { include });
    };
    PartnerAccountProfile.getPartnerAccountProfile = (query) => {
        return PartnerAccountProfile.findOne(query);
    };
    PartnerAccountProfile.getPartnerAccountProfiles = (query) => {
        return PartnerAccountProfile.findAndCountAll(query);
    };
    PartnerAccountProfile.createPartnerAccountProfile = (data) => {
        var model = {};
        if (data.partnerAccountId) model.partnerAccountId = data.partnerAccountId;
        if (data.firstName) model.firstName = data.firstName;
        if (data.lastName) model.lastName = data.lastName;
        if (data.firstNameFurigana) model.firstNameFurigana = data.firstNameFurigana;
        if (data.lastNameFurigana) model.lastNameFurigana = data.lastNameFurigana;
        if (data.corporateName) model.corporateName = data.corporateName;
        if (data.dateOfBirth) model.dateOfBirth = data.dateOfBirth;
        if (data.sex) model.sex = data.sex;
        if (data.zipCode) model.zipCode = data.zipCode;
        if (data.prefecture) model.prefecture = data.prefecture;
        if (data.address) model.address = data.address;
        if (data.nearestStation) model.nearestStation = data.nearestStation;
        if (data.phone) model.phone = data.phone;
        if (data.profileImageURL) model.profileImageURL = data.profileImageURL;

        return PartnerAccountProfile.create(model);
    };
    PartnerAccountProfile.updatePartnerAccountProfile = (model, data) => {
        if (data.partnerAccountId) model.partnerAccountId = data.partnerAccountId;
        if (data.firstName) model.firstName = data.firstName;
        if (data.lastName) model.lastName = data.lastName;
        if (data.firstNameFurigana) model.firstNameFurigana = data.firstNameFurigana;
        if (data.lastNameFurigana) model.lastNameFurigana = data.lastNameFurigana;
        if (data.corporateName) model.corporateName = data.corporateName;
        if (data.dateOfBirth) model.dateOfBirth = data.dateOfBirth;
        if (data.sex) model.sex = data.sex;
        if (data.zipCode) model.zipCode = data.zipCode;
        if (data.prefecture) model.prefecture = data.prefecture;
        if (data.address) model.address = data.address;
        if (data.nearestStation) model.nearestStation = data.nearestStation;
        if (data.phone) model.phone = data.phone;
        if (data.profileImageURL) model.profileImageURL = data.profileImageURL;

        return model.save();
    };
    PartnerAccountProfile.deletePartnerAccountProfile = (where) => {
        return PartnerAccountProfile.destroy({ where });
    };
    return PartnerAccountProfile;
};
