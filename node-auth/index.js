const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const authRouter = require('./authRouter')
const PORT = process.env.PORT || 5000;

const app = express();

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/auth', authRouter);

const start = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        app.listen(PORT, () => console.log(`server started on ${PORT}`))
    } catch (e) {
        console.log(e)
    }
}

start()