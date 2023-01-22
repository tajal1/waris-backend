import fs from 'fs';
import path from 'path';
import { promisify } from 'util';

const pFsReaddir = promisify(fs.readdir);
const isLogicFile = (file: string) =>
    file.indexOf('.') !== 0 && (file.slice(-9) === '.logic.ts' || file.slice(-9) === '.logic.js');

const loadBusinessLogics = async () => {
    let files = await pFsReaddir(__dirname);
    files = files.filter((file) => isLogicFile(file));
    await Promise.all(
        files.map(async (file) => {
            await import(path.join(__dirname, file));
        })
    );
};

export default loadBusinessLogics;
