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

    // get MessageTemplate using tag.
    const messageTemplates: { count: number, rows: TMessageTemplate[] } = await rMessageTemplate?.get({where: {tag}}, true);
    const messageTemplate = messageTemplates?.rows[0];
    let msgBody = messageTemplate?.msgBody;
    const templateAnnotation: { count: number, rows: TTemplateAnnotation[] } = await rTemplateAnnotation?.get({}, true);

    // replace MessageTemplate.msgBody using TemplateAnnotation with placeholder.
    for (let i = 0; i < templateAnnotation.rows.length; i++) {
        msgBody = messageTemplate?.msgBody?.replace(new RegExp(`\\b${templateAnnotation.rows[i].placeholder}\\b`, "gi"), placeholder[templateAnnotation.rows[i].variable]);
    }
    return {msgTitle: messageTemplate?.msgTitle, msgBody};
}

const logic: Logic<any> = async (req: any, Model: any) => {
    let data = {...req.body, ...req.params};
    try {
        // validate mail; check isAgreedTerms and isAgreedPDSTerms;
        const isValidEmail = emailValidation(req.body.email);
        if (!isValidEmail || !data.isAgreedTerms || !data.isAgreedPDSTerms) return Promise.reject({msg: "invalid"});

        // get partner
        const rPartner = IRC.instance.getResource('Partners');
        const partner: TPartner = await rPartner?.get({email: req.body.email});

        // if partner exist then send `already-registered` mail to partner using MessageTemplate.
        if (partner) {
            const placeholder: { [key: string]: any } = {
                name: "hasan",
            };
            sendMail(await getMessageTemplate("already-registered", placeholder,));
        } else {
            // if partner not exist then send `registration-page-link` mail to partner using MessageTemplate.
            const placeholder: { [key: string]: any } = {
                name: "hasan",
            };
            sendMail(await getMessageTemplate("registration-page-link", placeholder));
            const temporaryPartner = await Model.getModel({where: {email: req.body.email}});

            // and create temporaryPartner if it not exists.
            if (!temporaryPartner) {
                const temporaryPartner = await Model.creatModel({email: req.body.email});
                return temporaryPartner;
            }
            return temporaryPartner;
        }
    } catch (error: any) {
        return Promise.reject(error);
    }
};

Registerer.instance.register('TemporaryPartner', Method.post, logic);
