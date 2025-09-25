const express = require('express');
const cors = require('cors');
require('dotenv').config();
const shoesRoutes = require('./routes/shoes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/shoes', shoesRoutes);

app.listen(PORT, () => {
    console.log(`Server running on this ${PORT}`)
});