import { Logic, Method, Registerer } from 'lib-logic-injection-interface';
import { TThreadMessage } from '../stubs/threadmessage.type';

const deleteThreadMessage: Logic<any> = async (req: any, Model: any) => {
    const data = { ...req.body, ...req.params };
    try {
        const lastMessage: TThreadMessage = await Model.getModel({
            order: [['id', 'DESC']]
        });
        console.log('lastMessage id: ', lastMessage.id);
        if (lastMessage.id == data.id) {
            const message: TThreadMessage = await Model.deleteModel({ id: data.id });
            return message;
        }
        throw new Error("'only last message can delete'");
    } catch (error: any) {
        return Promise.reject(error);
    }
};

Registerer.instance.register('ThreadMessage', Method.del, deleteThreadMessage);
