import {IRC, IResComm} from 'lib-irc';
import {Logic, Method, Registerer} from 'lib-logic-injection-interface';
import {emailValidation} from '../functionals/emailValidation'
import {TPartner} from "../stubs/partner.type";
import {TMessageTemplate} from "../stubs/messagetemplate.type";
import {TTemplateAnnotation} from "../stubs/templateannotation.type";

const sendMail = (data: {}) => {
}

const getMessageTemplate = async (tag: string, placeholder: { [key: string]: any }) => {
    const rMessageTemplate: IResComm | undefined = IRC.instance.getResource('MessageTemplates');
    const rTemplateAnnotation: IResComm | undefined = IRC.instance.getResource('TemplateAnnotations');
    const messageTemplates: { count: number, rows: TMessageTemplate[] } = await rMessageTemplate?.get({where: {tag}}, true);
    const messageTemplate = messageTemplates?.rows[0];
    let msgBody = messageTemplate?.msgBody;
    const templateAnnotation: { count: number, rows: TTemplateAnnotation[] } = await rTemplateAnnotation?.get({}, true);
    for (let i = 0; i < templateAnnotation.rows.length; i++) {
        msgBody = messageTemplate?.msgBody?.replace(new RegExp(`\\b${templateAnnotation.rows[i].placeholder}\\b`, "gi"), placeholder[templateAnnotation.rows[i].variable]);
    }
    return {msgTitle: messageTemplate?.msgTitle, msgBody};
}

const logic: Logic<any> = async (req: any, Model: any) => {
    let data = {...req.body, ...req.params};
    try {
        const isValidEmail = emailValidation(req.body.email);
        if (!isValidEmail || !data.isAgreedTerms || !data.isAgreedPDSTerms) return Promise.reject({msg: "invalid"});
        const rPartner = IRC.instance.getResource('Partners');
        const temporaryPartner = await Model.getModel({where: {email: req.body.email}});
        if (temporaryPartner) {
            return Promise.reject({msg:"already verified email, goto registration page"});
        }
        const partner: TPartner = await rPartner?.get({email: req.body.email});
        if (partner) {
            const placeholder: { [key: string]: any } = {
                name: "hasan",
            };
            sendMail(await getMessageTemplate("already-registered", placeholder,));
            return partner;
        } else {
            const placeholder: { [key: string]: any } = {
                name: "hasan",
            };
            sendMail(await getMessageTemplate("registration-page-link", placeholder));
            const temporaryPartner = await Model.creatModel({email: req.body.email});
            return temporaryPartner;
        }
    } catch (error: any) {
        return Promise.reject(error);
    }
};

Registerer.instance.register('TemporaryPartner', Method.post, logic);
