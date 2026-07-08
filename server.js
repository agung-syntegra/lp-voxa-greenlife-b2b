const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5757;

app.use(express.static(path.join(__dirname), {
  extensions: ['html'],
  maxAge: 0,
  etag: true,
  lastModified: true,
}));

app.get('/health', (_req, res) => res.status(200).send('ok'));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`lp-voxa-greenlife-b2b listening on :${PORT}`);
});
