import { token } from './../../../../packages/user/controller/auth/AgencyAuthController';
export const headerTokenPayload = {
    headers: {
        token: {
            email: 'tanvir',
            subject: 'login',
            userId: -1,
            tokenId: 845002,
            createdAt: 1673690790636,
            iat: 1673690790,
            exp: 1673777190
        }
    }
};

export const headerTokenShape = ['email', 'subject', 'userId', 'tokenId', 'createdAt', 'iat', 'exp'];
