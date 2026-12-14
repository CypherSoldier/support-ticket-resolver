import express from 'express';
const app = express();
const port = Number(process.env.PORT) || 8000;
app.use(express.json());
app.get('/', (_req, res) => {
    res.send('Hello, World!');
});
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
export default app;
//# sourceMappingURL=server.js.map