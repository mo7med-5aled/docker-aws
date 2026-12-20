const express = require('express');
const mongoose = require('mongoose');   
const redis = require('redis');
const os = require('os');
// const { Client } = require('pg');

//init app
const app = express();
const PORT = 4000;

//connect to Redis
const REDIS_HOST = 'redis';
const REDIS_PORT = 6379;
const redisClient = redis.createClient({
    url: `redis://${REDIS_HOST}:${REDIS_PORT}`
});
redisClient.on('error', (err) => {
    console.log('Error connecting to Redis', err);
});
redisClient.on('connect', () => {
    console.log('Connected to Redis...');
});
redisClient.connect();

// Connect to PostgreSQL
// const DB_USER = 'root';
// const DB_PASSWORD = 'password';
// const DB_HOST = 'postgres';
// const DB_PORT = '5432';

// const URI = `postgresql://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}`;
// const client = new Client({
//     connectionString: URI
// });
// client.connect().then(() => {
//     console.log('Connected to PostgreSQL');
// }).catch((err) => {
//     console.log('Error connecting to PostgreSQL', err);
// });

// Connect to MongoDB
const DB_USER = 'root';
const DB_PASSWORD = 'password';
const DB_HOST = 'mongo';
const DB_PORT = '27017';
const URI = `mongodb://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}`;
mongoose.connect(URI).then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.log('Error connecting to MongoDB', err);
});



app.get('/', (req, res) => {
    redisClient.set('message', 'Hello, MR.anoubes!');
    console.log(`Trafic from host: ${os.hostname}`);
    res.send('<h1>Hello, Mohamed From AWS!</h1>');
});

app.get('/data', async (req, res) => {
    const message = await redisClient.get('message');
    res.send(`<h1>Data from Redis: </h1> <h2>${message}</h2>`);
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});