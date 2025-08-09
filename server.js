import './src/config/env.js';

import app from './src/app.js';

// Import config
import { config } from './src/config/env.js';

// Start server
app.listen(config.port, () => {
  console.log(`🚀 Server running in ${config.env} mode on port ${config.port}`);
});
