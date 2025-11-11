module.exports = {
  apps: [
    {
      name: 'web-app',
      script: '/app/build/bin/server.js',
      instances: 'max',
      exec_mode: 'cluster',
      autorestart: true,
    },
  ],
}
