import { headerTokenPayload, headerTokenShape } from './__mocks__/headerTokenPayload.mocks';
import { checkIfReqHeaderHasTokenPayload } from './../checkIfReqHeaderHasTokenPayload';

describe('Client token', () => {
    test('should return a token object', async () => {
        const payload: any = await checkIfReqHeaderHasTokenPayload(headerTokenPayload);

        let allExpectedPropsExitsInPayload = false;
        Object.keys(payload).forEach((item) => {
            if (!headerTokenShape.includes(item)) allExpectedPropsExitsInPayload = true;
        });

        expect(allExpectedPropsExitsInPayload).toBeFalsy();
    });
});
