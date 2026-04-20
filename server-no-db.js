require('dotenv').config();
const app = require('./src/model/app');
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server (no DB) on http://localhost:${PORT}`);
});

