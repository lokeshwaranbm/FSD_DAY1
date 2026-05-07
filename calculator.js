const { createServer } = require('node:http');

const hostname = '127.0.0.1';
const port = 3001;

const num1 = 20;
const num2 = 4;

const server = createServer((req, res) => {

  const sum = num1 + num2;
  const diff = num1 - num2;
  const product = num1 * num2;
  const divide = num1 / num2;

  res.statusCode = 200;

  res.setHeader('Content-Type', 'text/plain');

  res.write(`Number 1 : ${num1}\n`);
  res.write(`Number 2 : ${num2}\n`);
  res.write(`Addition Result : ${sum}\n`);
  res.write(`Subtraction Result : ${diff}\n`);
  res.write(`Multiplication Result : ${product}\n`);
  res.write(`Division Result : ${divide}\n`);
  res.end();

});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});