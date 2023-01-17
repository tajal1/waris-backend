'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agencyId: DataTypes.INTEGER,
    startDate: DataTypes.DATE,
    startTime: DataTypes.DATE,
    endTime: DataTypes.DATE,
    isAllDay: DataTypes.BOOLEAN,
    repeat: DataTypes.ENUM('NEVER', 'DAY', 'WEEK', 'MONTH', 'YEAR'),
    repeatCycle: DataTypes.INTEGER,
    endDate: DataTypes.DATE
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgencyHoliday extends Model {
        static associate(models: any) {
            AgencyHoliday.belongsTo(models.Agency, {
                as: 'agency'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgencyHoliday.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgencyHoliday.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgencyHoliday.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.startDate) model.startDate = data.startDate;
            if (data.startTime) model.startTime = data.startTime;
            if (data.endTime) model.endTime = data.endTime;
            if ('isAllDay' in data) model.isAllDay = data.isAllDay;
            if (data.repeat) model.repeat = data.repeat;
            if (data.repeatCycle) model.repeatCycle = +data.repeatCycle;
            if (data.endDate) model.endDate = data.endDate;

            return AgencyHoliday.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agencyId) model.agencyId = +data.agencyId;
            if (data.startDate) model.startDate = data.startDate;
            if (data.startTime) model.startTime = data.startTime;
            if (data.endTime) model.endTime = data.endTime;
            if ('isAllDay' in data) model.isAllDay = data.isAllDay;
            if (data.repeat) model.repeat = data.repeat;
            if (data.repeatCycle) model.repeatCycle = +data.repeatCycle;
            if (data.endDate) model.endDate = data.endDate;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgencyHoliday.destroy({ where, transaction });
        }
    }
    AgencyHoliday.init(Attributes, {
        sequelize,
        modelName: 'AgencyHoliday'
    });
    return AgencyHoliday;
};
