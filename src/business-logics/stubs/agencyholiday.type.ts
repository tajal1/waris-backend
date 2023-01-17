export type TAgencyHoliday = {
    agencyId: number;
    startDate: string;
    startTime: string;
    endTime: string;
    isAllDay: boolean;
    repeat: string;
    repeatCycle: number;
    endDate: string;
};
