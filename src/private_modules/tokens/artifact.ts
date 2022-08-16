import * as nanoId from 'randomstring';

export class Artifact {
    async generateArtifact(tokenLength: number): Promise<string> {
        const token = nanoId.generate({
            length: tokenLength
        });

        return token;
    }
}
