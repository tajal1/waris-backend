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

### Procedure (on new instance from scratch):

- connect to ec2 instance with ssh `ssh -i ../waris-dev.pem user@instance_public_ip`
- clone waris-dev repository and checkout to required branch (default dockerize)
- enter in waris-dev directory and build image `doker-compose build`
- start the container on background`docker-compose up -d`
- close the ssh connection

### Procedure (on existing instance from development updates):

- connect to ec2 instance with ssh `ssh -i ../waris-dev.pem user@instance_public_ip`
- go to waris backend directory `cd waris-backend`
- pull required changes/commits or switch to required branch
- stop running container (be sure you are inside waris-backend dir) `docker-compose down`
- list all existing docker image `docker image ls`
- from docker image list look for "waris-backend_app" repository and copy its IMAGE ID (eg : dd7f2ea89cf5)
- remove existing/old image of "waris-backend_app" repository referring its id `docker image rm dd7f2ea89cf5`
- removing is priority because our instance runs on 32gb, and it ensures a fresh build with file changes
- now build new image with file changes/updates `docker-compose build` (Be patient it may take time)
- after build done run the container in background `docker-compose up -d`
