import { emailValidation } from '../emailValidation';

describe('emailValidation', () => {
    test('should true', async () => {
        const response = emailValidation('hasan@gmail.com');
        expect(response).toEqual(true);
    });
    test('should false', async () => {
        const response = emailValidation('hasan');
        expect(response).toEqual(false);
    });
});
