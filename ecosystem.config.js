module.exports = {
  apps : [{
    name: "waris_backend",
    script: "npm",
    args: 'start prod',
    watch: true,
    env: {
      NODE_ENV: "production"
      NODE_APP_NAME=waris
      NODE_ENV=development
      APP_HOST=13.231.205.225
      PORT=8000
      IS_MONGODB_CLOUD_URL=true
      MONGODB_CLOUD_URL=mongodb://adminWaris:cejBas-wusgy9-qagxen@docdb-2022-10-06-10-20-17.cluster-c3edf5uganbf.ap-northeast-1.docdb.amazonaws.com:27017/waris?tls=true&tlsCAFile=/home/ubuntu/rds-combined-ca-bundle.pem&replicaSet=rs0&readPreference=secondaryPreferred&retryWrites=false
    },
  }],
}