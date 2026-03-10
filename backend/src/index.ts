import express from 'express';
import cors from 'cors';
import {ENV} from './config/env';
import { clerkMiddleware } from '@clerk/express'


const app = express();

app.use(cors({origin:ENV.FRONTEND_URL, credentials: true})); //allow cookies to be sent from the frontend"}));
app.use(clerkMiddleware()); //auth object will be attached to the req
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) =>{
    

    res.json({ 
        message: 'Hello world! This is the backend.',
        endpoints:{
            users: '/api/users',
            "products": '/api/products',
            "comments": '/api/comments'
        },
         });
})

app.listen(ENV.PORT, () => console.log(`Server is running on port ${ENV.PORT}`));