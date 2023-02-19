import { IRC } from 'lib-irc';
import { Logic, Registerer, Method } from 'lib-logic-injection-interface';
import { Transaction, Sequelize } from 'sequelize';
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
import { TPartnerAccountRole } from '../stubs/partneraccountrole.type';
import { TRole } from '../stubs/role.type';
// import { AttAgency } from '../stubs/att-agency.type';

const partnerProfileRegistration: Logic<any> = async (req: any, Model: any) => {
    console.log('invokinnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnggggggggggggggggggggggggggggggggggg', req.body.email);
    const t: Transaction = await Model.sequelize.transaction();
    //const t: Transaction = Sequelize.transaction();
    try {
        ///step:01 find temporary partner exist or not
        const rTemporaryPartners = IRC.instance.getResource('TemporaryPartners');
        let temporaryPartners: { count: number; rows: TTemporaryPartner[] } = await rTemporaryPartners?.get(
            {
                where: { email: req.body.email }
            },
            true
        );
        temporaryPartners = JSON.parse(JSON.stringify(temporaryPartners));

        ///step:02 if temporary partner dosen't exist reject whole operation

        if (!temporaryPartners.count) {
            //if no temporary partner found then send the message
            await Promise.reject({ message: 'please first verify or recheck your email, then try again' });
        } else if (!temporaryPartners.rows[0].isEmailVerified) {
            //if temporary partner not verified send the message
            await Promise.reject({ message: 'please first verify or recheck your email, then try again' });
        }
        ///step:03 if temporary partner exists then

        ////transaction:01 create Partners with temporary partner's data
        const rPartner = IRC.instance.getResource('Partners');
        let partnerbody: any = { ...temporaryPartners.rows[0] };
        delete partnerbody['id'];
        //const partner: TPartner = await rPartner?.transact('POST', partnerbody, t);
        const partner: TPartner = await Model.createModel(partnerbody, t);
        //const partner: TPartner = await Model.createModel(partnerbody, t);

        ////transaction:02 delete tempoprary partner's data
        const deletePartner = await rTemporaryPartners?.transact('DELETE', { id: temporaryPartners.rows[0].id }, t);

        ////transaction:03 create partner account with partner id and password
        req.body.password = await BcryptService.getHash(req.body.password.trim()); // password hasihing
        const rPartnerAccount = IRC.instance.getResource('PartnerAccounts');
        const partnerAccountBody = {
            partnerId: partner.id,
            password: req.body.password,
            salt: req.body.salt,
            domain: req.body.domain
        };
        const partnerAccount: TPartnerAccount = await rPartnerAccount?.transact('POST', partnerAccountBody, t);
        //const partnerAccount = await Model.createModel(partnerAccountBody, t);

        ///step:04 get role data where group is 'partner' and tag is 'default' to create partneraccountroles
        const rRoles = IRC.instance.getResource('Roles');
        const Role: { count: number; rows: TRole[] } = await rRoles?.get(
            {
                where: { group: 'PARTNER', tag: 'DEFAULT' }
            },
            true
        );

        ////transaction:04 create partnerAccountRoles with role id and partneraccount id
        const rPartnerAccountRoles = IRC.instance.getResource('PartnerAccountRoles');
        const dataPartnerRoles = { partnerAccountId: partnerAccount.id, roleId: Role.rows[0].id };
        const partnerAccountRoles: TPartnerAccountRole = await rPartnerAccountRoles?.transact(
            'POST',
            dataPartnerRoles,
            t
        );

        ////transaction:05 create partnerAccountAgencies with partner id and password
        const rPartnerAccountAgencies = IRC.instance.getResource('PartnerAccountAgencies');
        const partnerAccountAgencyBody = { partnerAccountId: partnerAccount.id, agencyId: req.body.agencyId };
        const partnerAccountAgencies: TPartnerAccountAgency = await rPartnerAccountAgencies?.transact(
            'POST',
            partnerAccountAgencyBody,
            t
        );

        ///step:05 return profile data
        const rPartnerBasicProfiles = IRC.instance.getResource('PartnerBasicProfile');
        const profile: any = await rPartnerBasicProfiles?.transact('POST', req.body, null);
        console.log('hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh', rPartnerBasicProfiles, profile);
        await t.commit();
        return {
            temporaryPartners,
            partner,
            deletePartner,
            partnerAccount,
            Role,
            partnerAccountRoles,
            partnerAccountAgencies,
            profile
        };

        // return profile;
    } catch (error: any) {
        await t.rollback();
        return Promise.reject(error);
    }
};

//Registerer.instance.register('PartnerBasicProfile', Method.post, partnerProfileRegistration);
Registerer.instance.register('Partner', Method.post, partnerProfileRegistration);
