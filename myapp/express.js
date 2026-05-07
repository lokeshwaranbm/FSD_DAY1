const express = require('express')
const app = express()
const port = 3002

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/name', (req, res) => {
  res.send('Lokeshwaran B')
})
app.get('/rollno', (req, res) => {
  res.send('23AI034')
})
app.get('/color', (req, res) => {
  res.send('Green')
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})