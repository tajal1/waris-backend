import { headerTokenPayload, headerTokenShape } from './__mocks__/headerTokenPayload.mocks';
import { checkIfReqHeaderHasTokenPayload } from './../checkIfReqHeaderHasTokenPayload';

describe('Client token', () => {
    test('should return a token object', async () => {
        const payload: any = await checkIfReqHeaderHasTokenPayload(headerTokenPayload);

        console.log(Object.entries(payload).toString() === Object.entries(headerTokenPayload.headers.token).toString());
    });
});
