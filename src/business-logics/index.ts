import fs from 'fs';
import path from 'path';
const basename = path.basename(__filename);

export const loadBusinessLogics = async () => {
    await import('./logics/agencyClientContact.post');
};
