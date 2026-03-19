const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// API route for future admin panel / CMS integration
app.get('/api/status', (req, res) => {
  res.json({ status: 'success', message: 'Backend is running and ready for admin panel integration.' });
});

app.get('/api/menu', (req, res) => {
    // Placeholder for fetching menu items from database
    res.json([
      { title: "早期再次來店特典", price: null },
      { title: "真・酸性自然直髮燙＋剪髮", price: "￥21,900" },
      { title: "碳酸泉+自然由來成分 94％ 全染+剪髮＋Hahonico護髮", price: "￥21,900" },
      { title: "剪髮", price: "￥6,600" }
    ]);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
