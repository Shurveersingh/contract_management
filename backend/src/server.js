const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

const blueprintRoutes = require('./routes/blueprints');
const contractRoutes = require('./routes/contracts');

app.use('/api/blueprints', blueprintRoutes);
app.use('/api/contracts', contractRoutes);

app.get('/', (req, res) => {
    res.send('Contract Management API');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
