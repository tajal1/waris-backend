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

// import { AttAgency } from '../stubs/att-agency.type';

const partnerProfileRegistration: Logic<any> = async (data: any, Model: any) => {
    const t: Transaction = await Model.sequelize.transaction();
    try {
        console.log('Invoking custom logic implementation');

        const rTemporaryPartners = IRC.instance.getResource('TemporaryPartner');
        const temporaryPartners: TTemporaryPartner = await rTemporaryPartners?.get({ params: { email: data.email } });

        const rPartner = IRC.instance.getResource('partner');
        const partner: TPartner = await rPartner?.transact('POST', temporaryPartners, t);

        const deletePartner = rTemporaryPartners?.transact('DELETE', temporaryPartners.id, t);

        const rPartnerAccount = IRC.instance.getResource('partnerAccount');
        const partnerAccount: TPartnerAccount = await rPartnerAccount?.transact('POST', { partnerId: partner.id }, t);

        const rPartnerAccountAgencies = IRC.instance.getResource('partnerAccountAgencies');
        const partnerAccountAgencies: TPartnerAccountAgency = await rPartnerAccountAgencies?.transact(
            'POST',
            { partAccountId: partnerAccount.id, agencyId: 2 },
            t
        );

        const profile = await Model.createModel(data, t);
        await t.commit();
        return { profile };
    } catch (error: any) {
        await t.rollback();
        return Promise.reject(error);
    }
};

Registerer.instance.register('PartnerAccountBasicProfiles', Method.post, partnerProfileRegistration);
