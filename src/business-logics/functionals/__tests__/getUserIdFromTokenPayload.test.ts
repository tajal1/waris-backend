import { getUserIdFromTokenPayload } from './../getUserIdFromTokenPayload';
import { headerTokenPayload } from './__mocks__/headerTokenPayload.mocks';

describe('Token payload', () => {
    test('should return positive integer type user id', async () => {
        const userId: any = await getUserIdFromTokenPayload(headerTokenPayload.headers.token);

        expect(Number.isInteger(userId)).toBeTruthy();
        expect(userId).toBeGreaterThan(0);
    });
});
