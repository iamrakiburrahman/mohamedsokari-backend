import cors from 'cors';
import express, { Application, Request, Response } from 'express';
import router from './routes';
import { Morgan } from './shared/morgen';
import globalErrorHandler from './globalErrorHandler/globalErrorHandler';
import { notFound } from './app/middleware/notFound';
import { welcome } from './utils/welcome';
import path from 'path';
const app: Application = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
//morgan
app.use(Morgan.successHandler);
app.use(Morgan.errorHandler);

//body parser
app.use(
     cors({
          origin: [
               'https://ecommercess-admin-dashboard.netlify.app',
               'http://72.61.147.39:4173',
               'http://72.61.147.39:4174',
               'http://72.61.147.39:5173',
               'http://localhost:5173',
               'http://localhost:4173',
               'http://127.0.0.1:5173',
               'http://127.0.0.1:4173',
          ],
          credentials: true,
     }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//file retrieve
app.use(express.static('uploads'));
app.use(express.static('public'));

//router
app.use('/api/v1', router);
//live response
app.get('/', (req: Request, res: Response) => {
     res.send(welcome());
});

//global error handle
app.use(globalErrorHandler);

//handle not found route;
app.use(notFound);

export default app;
