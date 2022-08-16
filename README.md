# Waris backend

## Setup Steps

1. Clone the repo
2. Install  [node.js](https://nodejs.org/en/download/), if don't have already installed (version ^16 preferred)
3. Go to the root of the project
4. Generate config file 
    `npm run create-config`
5. Install dependencies
    `npm install`
6. Build the app
    `npm run build`
7. Run the app
    `npm run start`

## Deployment

### Resources :

- EC2 (t2 micro 1gb 32gb)
- VPC default network
- Docker

### Procedure :

- connect to ec2 instance with ssh `ssh -i ../waris-dev.pem user@instance_public_ip`
- clone waris-dev repository and checkout to required branch (default dockerize)
- enter in waris-dev directory and build image `doker-compose build`
- start the container on background`docker-compose up -d`
- close the ssh connection