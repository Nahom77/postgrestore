import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';

import productRoutes from './routes/product.route.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(express.json());
app.use(cors());
app.use(helmet()); //Helmet is a security middleware that helps you protect your app by setting various HTTP headers
app.use(morgan('dev')); // Helps us to log requests

app.use('/api/products', productRoutes);

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
