import {IRC} from 'lib-irc';
import {Logic, Registerer} from 'lib-logic-injection-interface';
import {emailValidation} from '../functionals/emailValidation'
import {TPartner} from "../stubs/partner.type";

const sendMail = (data: {}) => {
}
const logic: Logic<any> = async (req: any, Model: any) => {
    try {
        const isValidEmail = emailValidation(req.body.email)
        if (!isValidEmail) return ({toast: 'invalid email'});


        console.log('Invoking custom logic implementation');
        const rPartner = IRC.instance.getResource('Partner');
        const partner: TPartner = await rPartner?.get({email: req.body.email});

        if (partner) {
            sendMail({msg: 'Already registered!'});
        } else {
            sendMail({msg: 'Registration page link', link: 'https://waris.com/registration'});
            const temporaryPartner = await Model.creatModel({email: req.body.email});
            return {temporaryPartner};
        }
    } catch (error: any) {
        console.log('invalid domain: error' + error);
        return Promise.reject(error);
    }
};

Registerer.instance.register('TemporaryPartner', 'POST', logic);
