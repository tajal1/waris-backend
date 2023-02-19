import dayjs from 'dayjs';

export const checkDateIsExpired = (date: string) => {
    if (date) {
        const formatDate = dayjs(date).format('YYYY-MM-DD');

        // const currentDateMidNight = dayjs().set("hour", 0).set("minute", 0).set("second", 0).set('millisecond', 0).$d.getTime();
        // const targetDate = dayjs(par).$d.getTime();

        const currentDateMidNight = new Date(new Date().setHours(0, 0, 0, 0)).getTime();
        const targetDate = new Date(formatDate).getTime();

        return currentDateMidNight > targetDate ? true : false;
    } else {
        return undefined;
    }
};
