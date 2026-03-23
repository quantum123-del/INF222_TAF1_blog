require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const articleRoutes = require('./routes/articleRoutes');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('../swagger.json'); // générer plus bas

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/articles', articleRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get('/', (req, res) => res.json({ message: 'API Blog - INF222' }));

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Serveur démarré sur : http://localhost:${PORT}`));