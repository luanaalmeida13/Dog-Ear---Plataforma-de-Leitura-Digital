import mongoose from 'mongoose';
import app from './app.js';
// PERSISTENCE ===========================================================
// ligação ao MongoDB Atlas; a connection string (com o nome da base de dados) fica no .env (MONGODB_URI)
mongoose.set('strictQuery', true);
await mongoose.connect(process.env.MONGODB_URI);
// START SERVER ===========================================================
const port = process.env.PORT ?? 8080;
app.listen(port, () => console.log(`Using port ${port}`));
