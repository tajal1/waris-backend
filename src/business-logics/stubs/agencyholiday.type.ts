export type TAgencyHoliday = {
    id: number;
    agencyId: number;
    startDate: string;
    startTime?: string;
    endTime?: string;
    isAllDay: boolean;
    repeat: string;
    repeatCycle: number;
    endDate?: string;
};
