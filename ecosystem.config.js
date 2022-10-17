module.exports = {
  apps : [{
    name: "waris_backend",
    script: "npm",
    args: 'start prod',
    watch: true,
    env: {
      NODE_ENV: "production"
    },
  }],
}