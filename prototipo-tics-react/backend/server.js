const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const formRoutes = require('./routes/form');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api', formRoutes);

const PORT = 4000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
