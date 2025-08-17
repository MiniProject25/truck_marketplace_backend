import express from 'express';
import router from './routes/index';
import { connectDB, createTables } from './config/db';
import dotenv from 'dotenv';
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors())

app.use(express.urlencoded({ extended: true }))
app.use(express.json());

(async () => {
    await connectDB();
    await createTables();
})();

app.use('/api', router);

app.get('/', (req: any, res: any) => {
    res.send('Welcome to the Truck Marketplace API');
})

app.listen(3000, () => {
    console.log('Server is running on port 3000');
})