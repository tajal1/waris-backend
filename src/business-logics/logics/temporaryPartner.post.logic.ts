import {IRC} from 'lib-irc';
import {Logic, Method, Registerer} from 'lib-logic-injection-interface';
import {emailValidation} from '../functionals/emailValidation'
import {TPartner} from "../stubs/partner.type";
import {TMessageTemplate} from "../stubs/messagetemplate.type";

const sendMail = (data: {}) => {
}

const logic: Logic<any> = async (req: any, Model: any) => {
    try {
        console.log("-----", JSON.stringify(Model), typeof Model);
        const isValidEmail = emailValidation(req.body.email)
        if (!isValidEmail) return Promise.reject({msg: "invalid email"});
        const rMessageTemplate = IRC.instance.getResource('MessageTemplate');
        console.log("rMessageTemplate-----", rMessageTemplate);

        const rPartner = IRC.instance.getResource('Partner');
        const partner: TPartner = await rPartner?.get({email: req.body.email});
        if (partner) {
            const messageTemplate: TMessageTemplate = await rMessageTemplate?.get({tag: "already-registered"}, false);
            console.log("pp messageTemplate-----", messageTemplate);
            sendMail({msgTitle: messageTemplate?.msgTitle, msgBody: messageTemplate?.msgBody});
            return partner;
        } else {
            const messageTemplate: TMessageTemplate = await rMessageTemplate?.get({tag: "registration-page-link"}, false);
            console.log("messageTemplate-----", messageTemplate);

            sendMail({msgTitle: messageTemplate?.msgTitle, msgBody: messageTemplate?.msgBody});
            const temporaryPartner = await Model.creatModel({email: req.body.email});
            return temporaryPartner;
        }
    } catch (error: any) {
        return Promise.reject(error);
    }
};

Registerer.instance.register('TemporaryPartner', Method.post, logic);
