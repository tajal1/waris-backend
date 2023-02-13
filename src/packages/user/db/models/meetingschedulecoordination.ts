'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    meetingScheduleId: DataTypes.INTEGER,
    party: DataTypes.ENUM('agent', 'partner', 'client'),
    startTime: DataTypes.DATE,
    remarks: DataTypes.TEXT
};

module.exports = (sequelize: any, DataTypes: any) => {
    class MeetingScheduleCoordination extends Model {
        static associate(models: any) {
            MeetingScheduleCoordination.belongsTo(models.MeetingSchedule, {
                as: 'meetingSchedule'
            });
        }

        public static getModelById(id: number, include?: any) {
            return MeetingScheduleCoordination.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return MeetingScheduleCoordination.findOne(query);
        }

        public static getModelCollection(query: any) {
            return MeetingScheduleCoordination.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.meetingScheduleId) model.meetingScheduleId = +data.meetingScheduleId;
            if (data.party) model.party = data.party;
            if (data.startTime) model.startTime = data.startTime;
            if (data.remarks) model.remarks = data.remarks;

            return MeetingScheduleCoordination.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.meetingScheduleId) model.meetingScheduleId = +data.meetingScheduleId;
            if (data.party) model.party = data.party;
            if (data.startTime) model.startTime = data.startTime;
            if (data.remarks) model.remarks = data.remarks;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return MeetingScheduleCoordination.destroy({ where, transaction });
        }
    }
    MeetingScheduleCoordination.init(Attributes, {
        sequelize,
        modelName: 'MeetingScheduleCoordination'
    });
    return MeetingScheduleCoordination;
};
