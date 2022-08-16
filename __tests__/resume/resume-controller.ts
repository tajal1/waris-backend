import supertest from 'supertest';
import { uploadResume } from '../../src/app/controllers/resume/resume-controller';
import nodeServer from '../../src/app/routes/index';

describe('Resume managing', () => {
    describe('Download resume', () => {
        test('should return a 200 status code', async () => {
            console.log(await uploadResume);
        });
    });
});
