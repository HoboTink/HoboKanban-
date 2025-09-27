import { app } from './app.js';
import { env } from './config/env.js';
import { logger } from './lib/logger.js';
const port = env.PORT;
app.listen(port, () => {
    logger.info(`Backend server ready on http://localhost:${port}`);
});
//# sourceMappingURL=server.js.map