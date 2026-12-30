import express from 'express';
import cors from 'cors';
import { requestLogger } from './middleware.js';
import { errors } from 'celebrate';
import { errorHandler } from './middleware.js';
import subscriptionRouter, { pendingSubscriptionsRouter } from './routes/subscription.routes.js';
import authRouter from './routes/auth.routes.js';
import highlightRouter from './routes/highlight.routes.js';
import noteRouter from './routes/note.routes.js';
import reviewRouter, { curatorRouter, publicReviewsRouter, ratingsRouter } from './routes/review.routes.js';
import libraryRouter, { publicationReadersRouter } from './routes/library.routes.js';
import readerRouter from './routes/reader.routes.js';
import shelfRouter from './routes/shelf.routes.js';
import readingRouter from './routes/reading.routes.js';
import bookmarkRouter from './routes/bookmark.routes.js';
import statisticsRouter from './routes/statistics.routes.js';

// EXPRESS ===========================================================
const app = express();
app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json());
//MIDDLEWARE ===========================================================
app.use(requestLogger);

//ROUTING ===========================================================
// cada US acrescenta aqui o seu router, ex.: app.use('/api/readers', readerRouter);
app.use('/api/auth', authRouter);                                // US056/US057 - login
app.use('/api/subscriptions', pendingSubscriptionsRouter);       // US055 - pedidos pendentes (administrador)
app.use('/api/readers/:readerId/subscriptions', subscriptionRouter);
app.use('/api/readers/:readerId/publications/:publicationId/highlights', highlightRouter);
app.use('/api/readers/:readerId/publications/:publicationId/notes', noteRouter);
app.use('/api/readers/:readerId/publications/:publicationId/bookmarks', bookmarkRouter);
app.use('/api/readers/:readerId/publications/:publicationId/reviews', reviewRouter);
app.use('/api/curator', curatorRouter);
app.use('/api/publications/ratings', ratingsRouter);
app.use('/api/publications/:publicationId/reviews', publicReviewsRouter);
app.use('/api/publications/:publicationId/readers', publicationReadersRouter);
app.use('/api/readers/:readerId/library/:publicationId/pages', readingRouter);
app.use('/api/readers/:readerId/library', libraryRouter);
app.use('/api/readers/:readerId/shelves', shelfRouter);
app.use('/api/readers', readerRouter);
app.use('/api/publishers/:publisherId/statistics', statisticsRouter);
app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint não encontrado' });
});
//Errors (must be last, in this order) ===========================================================
app.use(errors());                      // celebrate validation errors -> 400
app.use(errorHandler);

export default app;
