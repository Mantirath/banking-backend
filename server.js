require('dotenv').config();

async function startServer() {
  try {
    const connectToDB = require('./db');
    const app = require('./src/model/app');
    
    await connectToDB();
    console.log('Database connected successfully');
    
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Server started on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
