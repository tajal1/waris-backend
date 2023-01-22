import jsonwebtoken from 'jsonwebtoken';

class Jwt {
    public verify(token: string, jwtSecret: string) {
        return jsonwebtoken.verify(token, jwtSecret);
    }

    public sign(payload: object, jwtSecret: string, options?: object) {
        return jsonwebtoken.sign(payload, jwtSecret, options);
    }

    public decode(token: string) {
        return jsonwebtoken.decode(token);
    }
}

export default Jwt;
