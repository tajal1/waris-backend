import bcrypt from 'bcrypt';
import { BCRYPT_CONSTANTS } from './bcrypt.constants';

class BcryptService {
    static async getHash(password: string): Promise<string> {
        return bcrypt.hash(password, BCRYPT_CONSTANTS.BCRYPT_SALT_ROUND);
    }

    static async compareHash(password: string, hash: string): Promise<boolean> {
        return bcrypt.compare(password, hash);
    }
}
export default BcryptService;
