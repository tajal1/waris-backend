FROM node:16.14.0

WORKDIR /waris

COPY package.json ./

RUN npm install

COPY . .

RUN npm run build

COPY swagger.json ./dist
COPY /src/packages/user/db/config/config.json /waris/dist/packages/user/db/models/../config/config.json

EXPOSE 8000


