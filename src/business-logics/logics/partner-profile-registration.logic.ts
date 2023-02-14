import { IRC } from 'lib-irc';
import { Logic, Registerer, Method } from 'lib-logic-injection-interface';
import { Transaction } from 'sequelize';
// import {} from '../stubs/temporarypartner.type'
// import {} from '../stubs/partner.type'
// import {} from '../stubs/partneraccount.type'
// import {} from '../stubs/partneraccountagency.type'
// import {} from '../stubs/temporarypartner.type'
import { TTemporaryPartner } from '../stubs/temporarypartner.type';
import { TPartner } from '../stubs/partner.type';
import { TPartnerAccount } from '../stubs/partneraccount.type';
import { TPartnerAccountAgency } from '../stubs/partneraccountagency.type';
import BcryptService from '../../private-modules/bcrypt/bcrypt';
// import { AttAgency } from '../stubs/att-agency.type';

const partnerProfileRegistration: Logic<any> = async (data: any, Model: any) => {
    const t: Transaction = await Model.sequelize.transaction();
    try {
        console.log('Invoking custom logic implementation');
        //step:01 find temporary partner exist or not
        const rTemporaryPartners = IRC.instance.getResource('TemporaryPartners');
        const temporaryPartners: { count: number; rows: TTemporaryPartner[] } = await rTemporaryPartners?.get(
            {
                where: { email: data.body.email }
            },
            true
        );

        //step:02 if temporary partner dosen't exist reject whole operation
        if (!temporaryPartners) {
            Promise.reject({ message: "temporary partner dosen't exist" });
        }

        //step:03 if temporary partner exists then

        //transition:01 create Partners with temporary partner's data
        const rPartner = IRC.instance.getResource('Partners');
        const partner: TPartner = await rPartner?.transact('POST', temporaryPartners, t);

        //transition:02 delete tempoprary partner's data
        const deletePartner = rTemporaryPartners?.transact('DELETE', temporaryPartners.rows[0].id, t);

        //transition:03 create partner account with partner id and password
        data.password = await BcryptService.getHash(data.password.trim()); // password hasihing
        const rPartnerAccount = IRC.instance.getResource('PartnerAccounts');
        const partnerAccountBody = { partnerId: partner.id, password: data.password };
        const partnerAccount: TPartnerAccount = await rPartnerAccount?.transact('POST', partnerAccountBody, t);

        //transition:04 create partner account with partner id and password
        const rPartnerAccountAgencies = IRC.instance.getResource('PartnerAccountAgencies');
        const partnerAccountAgencies: TPartnerAccountAgency = await rPartnerAccountAgencies?.transact(
            'POST',
            { partAccountId: partnerAccount.id, agencyId: data.agencyId },
            t
        );

        //transition:04 create partnerBasicProfiles
        const profile = await Model.createModel(data, t);
        //step:04 commit transaction
        await t.commit();

        //step:05 return profile data
        return profile;
    } catch (error: any) {
        await t.rollback();
        return Promise.reject(error);
    }
};

Registerer.instance.register('PartnerAccount', Method.post, partnerProfileRegistration);
