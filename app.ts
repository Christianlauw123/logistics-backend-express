import express from 'express';
import type { Request } from 'express';

import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';

const app = express();

app.use(helmet());
app.use((req, res, next) => {
  const start = Date.now();
  next();
  const end = Date.now() - start;
  console.log(`Time difference ${end}ms`);
});
app.use(cors());
app.use(express.json());

morgan.token('body', (req) => {
  const request = req as Request;
  return JSON.stringify(request.body);
});

app.use(
  morgan(
    ':remote-addr - :remote-user [:date[iso]] ":method :url HTTP/:http-version" :status :res[content-length] :body ":referrer" ":user-agent"'
  )
);

export { app };
