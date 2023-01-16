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

export type headerTokenShape = {
    email: string;
    subject: string;
    userId: number;
    tokenId: number;
    createdAt: string | number;
    iat: string | number;
    exp: string | number;
};
