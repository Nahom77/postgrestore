import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(express.json());
app.use(cors());
//  Helmet is a security middleware that helps you protect your app by setting various HTTP headers
app.use(helmet());

// Helps us to log requests
app.use(morgan('dev'));

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
