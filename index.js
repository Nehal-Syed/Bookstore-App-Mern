import express, { request, response } from "express";
import { PORT, mongoDBURL } from "./config.js";
import mongoose, { Mongoose } from "mongoose";
import booksRoute from './routes/booksRoute.js';
import cors from 'cors';

const app = express();

// middleware for parsing request body
app.use(express.json());


//middleware for handling CORS policy
//opt1 : allow all origins with default of cors(*)
//app.use(cors());

//opt2: allow custom origin - more secure - allows more security
/* app.use(
    cors({
        origin: 'http://localhost:2222',
        method: ['GET','POST','PUT','DELETE'],
        allowedHeaders: ['Content-Type'],
    })
); */

app.get('/', (request, response) => {
    console.log(request)
    return response.status(234).send('Nehal Syed - Mern Project')
});

app.use('/books', booksRoute);

mongoose
    .connect(mongoDBURL)
    .then(() => {
        console.log('App connected to Database');
        app.listen(PORT, () => {
            console.log(`App is listening to port: ${PORT}`);
        });
    })
    .catch((error) =>{
        console.log(error);
    });