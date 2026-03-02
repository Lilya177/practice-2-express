const express = require('express');
const app = express();
const port = 3000;

// Товары салона оптики
let products = [
  { id: 1, name: 'Солнцезащитные очки RayBan', price: 12000 },
  { id: 2, name: 'Оправа для зрения Vogue', price: 8500 },
  { id: 3, name: 'Контактные линзы Acuvue (30 шт.)', price: 2400 }
];

// Middleware для JSON
app.use(express.json());

// Главная страница
app.get('/', (req, res) => {
  res.send('Добро пожаловать в салон оптики ');
});


// ===== CRUD =====

// Получить все товары
app.get('/products', (req, res) => {
  res.json(products);
});

// Получить товар по id
app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);

  if (!product) {
    return res.status(404).json({ message: 'Товар не найден' });
  }

  res.json(product);
});

// Добавить товар
app.post('/products', (req, res) => {
  const { name, price } = req.body;

  if (!name || !price) {
    return res.status(400).json({ message: 'Название и цена обязательны' });
  }

  const newProduct = {
    id: Date.now(),
    name,
    price
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// Обновить товар
app.patch('/products/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);

  if (!product) {
    return res.status(404).json({ message: 'Товар не найден' });
  }

  const { name, price } = req.body;

  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = price;

  res.json(product);
});

// Удалить товар
app.delete('/products/:id', (req, res) => {
  const productExists = products.some(p => p.id == req.params.id);

  if (!productExists) {
    return res.status(404).json({ message: 'Товар не найден' });
  }

  products = products.filter(p => p.id != req.params.id);
  res.json({ message: 'Товар удалён 👓' });
});


// Запуск сервера
app.listen(port, () => {
  console.log(`Сервер салона оптики запущен на http://localhost:${port}`);
});