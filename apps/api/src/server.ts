import express from 'express';
import type { Request, Response } from 'express';

const app = express();
const port = Number(process.env.PORT) || 8000;

app.use(express.json());

app.get('/', (_req: Request, res: Response) => {
  res.send('Hello, World!');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

export default app;
