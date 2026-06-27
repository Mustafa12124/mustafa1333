const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();
const PORT = 3000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.static('.')); // Serve static files (index.html)

// Initialize default data if not exists
async function initDefaultData() {
  // Default settings
  const existingSettings = await prisma.setting.findFirst();
  if (!existingSettings) {
    await prisma.setting.create({
      data: {
        name: "مركز قطع الغيار الذكي",
        owner: "المدير العام",
        year: "2024",
        whatsapp: "9647800000000",
        telegram: "username"
      }
    });
  }

  // Default categories
  const existingCats = await prisma.category.findMany();
  if (existingCats.length === 0) {
    await prisma.category.createMany({
      data: [
        { name: "شاشات" },
        { name: "بطاريات" },
        { name: "فلاتات شحن" }
      ]
    });
  }

  // Default auth
  const existingAuth = await prisma.auth.findFirst();
  if (!existingAuth) {
    await prisma.auth.create({
      data: {
        user: "admin",
        pass: "admin123"
      }
    });
  }
}

// ================== Products API ==================
app.get('/api/products', async (req, res) => {
  const products = await prisma.product.findMany();
  res.json(products);
});

app.post('/api/products', async (req, res) => {
  const product = await prisma.product.create({
    data: req.body
  });
  res.json(product);
});

app.delete('/api/products/:id', async (req, res) => {
  await prisma.product.delete({
    where: { id: parseInt(req.params.id) }
  });
  res.json({ success: true });
});

// ================== Categories API ==================
app.get('/api/categories', async (req, res) => {
  const categories = await prisma.category.findMany();
  res.json(categories);
});

app.post('/api/categories', async (req, res) => {
  const category = await prisma.category.create({
    data: req.body
  });
  res.json(category);
});

app.delete('/api/categories/:id', async (req, res) => {
  await prisma.category.delete({
    where: { id: parseInt(req.params.id) }
  });
  res.json({ success: true });
});

// ================== Settings API ==================
app.get('/api/settings', async (req, res) => {
  const settings = await prisma.setting.findFirst();
  res.json(settings);
});

app.put('/api/settings', async (req, res) => {
  const { id, ...data } = req.body;
  const settings = await prisma.setting.update({
    where: { id: id || 1 },
    data
  });
  res.json(settings);
});

// ================== Auth API ==================
app.get('/api/auth', async (req, res) => {
  const auth = await prisma.auth.findFirst();
  res.json(auth);
});

app.put('/api/auth', async (req, res) => {
  const { id, ...data } = req.body;
  const auth = await prisma.auth.update({
    where: { id: id || 1 },
    data
  });
  res.json(auth);
});

// Start server
async function startServer() {
  await initDefaultData();
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer()
  .catch(e => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
