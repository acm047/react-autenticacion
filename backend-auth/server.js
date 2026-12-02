const path = require('path');
const jsonServer = require('json-server');
const auth = require('json-server-auth');
const cors = require('cors');

const rules = require('./rules.json');

const app = jsonServer.create();
// Resuelve db.json relativo a este archivo, no al directorio desde donde ejecutas `node server.js`
const router = jsonServer.router(path.join(__dirname, 'db.json'));

// json-server-auth necesita acceso a la base de datos del router
app.db = router.db;

app.use(cors());
app.use(jsonServer.bodyParser);

// Orden requerido por json-server-auth: rewriter -> auth -> router
app.use(auth.rewriter(rules));
app.use(auth);
app.use(router);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
