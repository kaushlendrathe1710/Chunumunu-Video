module.exports = {
  apps: [{
    // The name PM2 will use to identify your worker process
    name: 'chunumunu-video-worker',

    // Path to your main worker file - adjust this to match your actual file
    script: './src/index.js',

    // Single instance is optimal for video processing on t3.small
    instances: 1,
    exec_mode: 'fork',   // important for single worker

    // Automatic restart configuration for reliability
    autorestart: true,        // Restart if the process crashes
    watch: false,            // Don't restart on file changes in production

    // Memory management - crucial for video processing workloads
    max_memory_restart: '1500M',  // Restart if memory usage exceeds 1.5GB

  }]
};