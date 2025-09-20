import express from 'express';
import cookieParser from 'cookie-parser';
import gymRouter from './Routes/gym.js';
import MembershipRouter from './Routes/membership.js';
import Member from './Routes/member.js';
import generalRouter from './Routes/general.js';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './DBConn/conn.js';
import generateDataRouter from './Routes/generateData.js';
import transactionRouter from './Routes/transaction.js';
import userRoutes from './Routes/userRoutes.js';

dotenv.config();


const app = express();
const PORT = process.env.PORT|| 4000;
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));

app.use(cookieParser());
app.use(express.json());
connectDB();


app.use('/auth', gymRouter);
app.use('/plans', MembershipRouter);
app.use('/members', Member);
app.use('/general', generalRouter);
app.use('/generate', generateDataRouter);
app.use('/transactions', transactionRouter);
app.use('/User', userRoutes);

// app.get('/', (req, res) => {
//   res.send(  { message: 'Hello from the server!' });
// });

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});