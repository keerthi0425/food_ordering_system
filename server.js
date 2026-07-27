const express = require('express');
const app = express();

app.use(express.json());

app.post('/order', (req, res) => {
  const order = req.body;
  console.log(order);
  res.send("Order received!");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
