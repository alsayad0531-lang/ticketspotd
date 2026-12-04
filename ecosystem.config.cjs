module.exports = {
  apps: [{
    name: "RS-TAME-Bot",
    script: "dist/server.cjs",
    cwd: __dirname,
    env: {
      NODE_ENV: "production"
    },
    watch: false,
    max_memory_restart: "500M",
    log_date_format: "YYYY-MM-DD HH:mm:ss",
    error_file: "logs/error.log",
    out_file: "logs/output.log",
    merge_logs: true,
    autorestart: true,
    restart_delay: 5000,
    max_restarts: 10,
    min_uptime: 10000,
    exp_backoff_restart_delay: 100,
  }]
};
