import { Logic, Method, Registerer } from 'lib-logic-injection-interface';
import { TThreadMessage } from '../stubs/threadmessage.type';

const editThreadMessage: Logic<any> = async (req: any, Model: any) => {
    const data = { ...req.body, ...req.params };
    try {
        const lastMessage: TThreadMessage = await Model.getModel({ order: [['id', 'DESC']] });
        console.log('lastMessage id: ', lastMessage.id);
        const model: TThreadMessage = await Model.getModelById(data?.id);
        if (model === null || data.message === '') return Promise.reject({ msg: 'message can not be empty' });
        if (lastMessage.id == data.id) {
            const message: TThreadMessage = await Model.updateModel(model, data);
            return { message };
        }
        throw new Error('Only last message can edit');
    } catch (error: any) {
        return Promise.reject(error);
    }
};

Registerer.instance.register('ThreadMessage', Method.put, editThreadMessage);
Registerer.instance.register('ThreadMessage', Method.patch, editThreadMessage);
