module.exports = {
  apps: [{
    // 应用名称
    name: "advaitlabs",
    
    // 启动脚本
    script: "npm",
    args: "start",
    
    // 工作目录
    cwd: "/home/ubuntu/advaitlabs",
    
    // 实例数量（1个实例即可）
    instances: 1,
    
    // 自动重启
    autorestart: true,
    
    // 文件监听（生产环境建议关闭）
    watch: false,
    
    // 内存限制
    max_memory_restart: "1G",
    
    // 环境变量
    env: {
      NODE_ENV: "production",
      PORT: 3000
    },
    
    // 开发环境配置
    env_development: {
      NODE_ENV: "development",
      PORT: 3000
    },
    
    // 日志配置
    log_file: "./logs/combined.log",
    out_file: "./logs/out.log",
    error_file: "./logs/error.log",
    log_date_format: "YYYY-MM-DD HH:mm:ss Z",
    
    // 其他配置
    min_uptime: "10s",
    max_restarts: 10,
    
    // 健康检查
    health_check_grace_period: 3000,
    
    // 优雅关闭
    kill_timeout: 5000,
    listen_timeout: 3000,
    
    // 进程间通信
    exec_mode: "fork"
  }],
  
  // 部署配置（可选）
  deploy: {
    production: {
      user: "ubuntu",
      host: "your-server-ip",
      ref: "origin/main",
      repo: "your-git-repo-url",
      path: "/home/ubuntu/advaitlabs",
      "pre-deploy-local": "",
      "post-deploy": "npm install && npm run build && pm2 reload ecosystem.config.js --env production",
      "pre-setup": ""
    }
  }
};
