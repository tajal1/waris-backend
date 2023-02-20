import dayjs from 'dayjs';

export const checkDateIsExpired = (date: string): boolean => {
    /**
     * Here we've checked only expire date based on currentDateMidNight date
     * TODO - If need to check expire date based on time, need create new function
     * TODO - New function only checked by milisecond to milisecond.
     */
    const formatDate = dayjs(date).format('YYYY-MM-DD');

    // const currentDateMidNight = dayjs().set("hour", 0).set("minute", 0).set("second", 0).set('millisecond', 0).$d.getTime();
    // const targetDate = dayjs(par).$d.getTime();

    const currentDateMidNight = new Date(new Date().setHours(0, 0, 0, 0)).getTime();
    const targetDate = new Date(formatDate).getTime();

    return currentDateMidNight > targetDate ? true : false;
};
