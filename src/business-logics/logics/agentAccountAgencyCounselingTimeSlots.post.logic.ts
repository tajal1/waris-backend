import { Logic, Registerer, Method } from 'lib-logic-injection-interface'
import dayjs from 'dayjs'
import { Op, literal } from 'sequelize'

const createAgentAccountAgencyCounselingTimeSlot: Logic<any> = async (req: any, Model: any) => {
    const MIN_DURATION = 30
    const MAX_DURATION = 60

    try {
        const data = { ...req?.body, ...req?.params }

        const timeDuration = data?.minuteDuration <= MIN_DURATION ? MIN_DURATION : MAX_DURATION

        const endTime = dayjs(data?.startTime).add(data?.minuteDuration + 30, 'minute')
        const startTime = dayjs(data?.startTime).subtract(30, 'minute')

        const isAvailableSlot = await Model.getModel({
            attributes: ['id'],
            where: {
                [Op.and]: [
                    {
                        startTime: {
                            [Op.lt]: endTime?.toDate()
                        }
                    },
                    literal(
                        `DATE_ADD(startTime, INTERVAL minuteDuration MINUTE) > '${startTime?.toISOString()}'`
                    ),
                    {
                        agentAccountAgencyId: data?.agentAccountAgencyId
                    }
                ]
            }
        })

        if (isAvailableSlot) throw new Error('This Slot already booked')

        return await Model.createModel({...data, timeDuration})
    } catch (error) {
        return Promise.reject(error)
    }
}

Registerer.instance.register(
    'AgentAccountAgencyCounselingTimeSlot',
    Method.post,
    createAgentAccountAgencyCounselingTimeSlot
)
