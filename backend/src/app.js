import express from 'express';
import cors from 'cors';
import postRoutes from './routes/postRoutes.js';
import errorHandler from "./middlewares/errorHandler.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use('/posts', postRoutes);

app.use(errorHandler);

export default app;