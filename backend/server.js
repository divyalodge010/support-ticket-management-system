require('dotenv').config();
const express = require('express');
const cors = require('cors');  
const app = express();
const db = require('./db');

app.use(cors({
    origin: 'http://localhost:5173',    // React dev server
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));

 app.use(express.json());

const PORT = process.env.PORT;

const userRoutes = require('./routes/userRoutes');
const ticketRoutes = require('./routes/ticketRoutes')
const adminRoutes = require('./routes/adminRoutes');

app.use('/user',userRoutes);
app.use('/api/ticket', ticketRoutes);
app.use('/api/admin', adminRoutes);

app.listen(PORT ,() =>{
  console.log(`listening on port ${PORT}`);
  
})