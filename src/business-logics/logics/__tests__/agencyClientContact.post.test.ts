import { agencyClientContactFormData as dummyReqPayload } from './__mocks__/dummyClientContact.post.mocks';
import { createAgencyClientContacts } from '../agencyClientContact.post';
import * as AgencyClientContact from '../../../packages/user/db/models/agencyclientcontact';

describe('Client token', () => {
    test('should return a token object', async () => {
        const model = AgencyClientContact;
        const contacts: any = await createAgencyClientContacts(dummyReqPayload, model);

        expect(contacts.headers.token).toBeDefined();
    });

    test('should have token id length', async () => {
        const model = AgencyClientContact;
        const contacts: any = await createAgencyClientContacts(dummyReqPayload, model);
        const tokenId = String(contacts.headers.token.tokenId);

        expect(tokenId.length).toBeGreaterThan(1);
    });

    test('should have user id', async () => {
        const model = AgencyClientContact;
        const contacts: any = await createAgencyClientContacts(dummyReqPayload, model);
        const userId = String(contacts.headers.token.userId);

        expect(userId.length).toBeGreaterThan(0);
    });
});
