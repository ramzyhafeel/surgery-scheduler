import express from 'express'
import dotenv from 'dotenv'


const app = express()
dotenv.config()

const PORT = process.env.PORT || 5000

if (!PORT) {
  console.error('PORT is not defined in the environment variables');
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
}) 
app.get('/', (req, res) => {
  res.send('Hello, World!')
})