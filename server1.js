const express = require('express');
const app = express();
const port = 3000;
//middleware to log request details
app.use((req,res,next)=>{
    const now = new Date();
    console.log(`${now.toISOString()} - ${req.method} ${req.url}`);
    next();
});
app.use(express.static('public'));
app.use(express.json());
//routes
app.get('/', (req, res) => {
  res.send('Hello World!');
});
app.post('/data', (req, res) => {
  res.send('Data received!');
});
app.get('/hello/:name', (req, res) => {
    const name = req.params.name;
    res.send(`Hello, ${name}!`);
});
app.get('/api/users', (req, res) => {
  const users = [
    { id: 1, name: 'Rahul' },
    { id: 2, name: 'Aditi' }
  ];
  res.json(users); // send JSON response
});
app.get('/weather/:city', (req, res) => {
    const city = req.params.city;
    // Dummy weather data
    res.json({ city, temp: '30°C' });
});
app.get('/api/users', (req, res) => {
    res.json(users);
});
app.post('/api/users', (req, res) => {
    const { name } = req.body;
    if(!name) return res.status(400).json({ error: 'Name is required' });
    const newUser = { id: users.length + 1, name };
    users.push(newUser);
    res.status(201).json(newUser);
});
//start server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});