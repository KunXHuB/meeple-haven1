const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = 3000;

// ใช้ MongoDB ในเครื่อง หรือเปลี่ยนเป็น URL ของ MongoDB Atlas
const MONGO_URI = 'mongodb+srv://xxemi331_db_user:GJyGULSIIG7lRVSj@cluster0.w1pingj.mongodb.net/';

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Schema & Model (Mongoose)
const gameSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    cat: {
      type: String,
      required: true,
      enum: ['family', 'strategy', 'party', 'coop']
    },
    price: { type: Number, required: true, min: 0 },
    players: { type: String, default: 'ภาษาไทย', trim: true },
    img: { type: String, default: '', trim: true },
    emoji: { type: String, default: '🎲', trim: true },
    bg: {
      type: String,
      default: 'linear-gradient(135deg,#ffb545,#ff6b4a)',
      trim: true
    },
    stock: { type: Number, default: 10, min: 0 },
    sold: { type: Number, default: 0, min: 0 }
  },
  { timestamps: true }
);

const Game = mongoose.model('Game', gameSchema);

// 1) GET /api/games — ดึงข้อมูลทั้งหมด (รองรับกรอง ?cat= และค้นหา ?q=)
app.get('/api/games', async (req, res) => {
  try {
    const filter = {};
    if (req.query.cat && req.query.cat !== 'all') {
      filter.cat = req.query.cat;
    }
    if (req.query.q) {
      const safeQ = req.query.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.name = { $regex: safeQ, $options: 'i' };
    }
    const games = await Game.find(filter).sort({ createdAt: -1 });
    res.json(games);
  } catch (err) {
    res.status(500).json({ message: 'ดึงข้อมูลไม่สำเร็จ', error: err.message });
  }
});

// 2) GET /api/games/:id — ดึงข้อมูล 1 รายการ (Path Parameter)
app.get('/api/games/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'รูปแบบ ID ไม่ถูกต้อง' });
    }
    const game = await Game.findById(req.params.id);
    if (!game) {
      return res.status(404).json({ message: 'ไม่พบข้อมูลเกมนี้' });
    }
    res.json(game);
  } catch (err) {
    res.status(500).json({ message: 'ดึงข้อมูลไม่สำเร็จ', error: err.message });
  }
});

// 3) POST /api/games — เพิ่มข้อมูลใหม่
app.post('/api/games', async (req, res) => {
  try {
    const { name, cat, price, players, img, emoji, bg, stock, sold } = req.body;
    const newGame = await Game.create({
      name,
      cat,
      price: Number(price),
      players: players || 'ภาษาไทย',
      img: img || '',
      emoji: emoji || '🎲',
      bg: bg || 'linear-gradient(135deg,#ffb545,#ff6b4a)',
      stock: stock !== undefined ? Number(stock) : 10,
      sold: sold !== undefined ? Number(sold) : 0
    });
    res.status(201).json(newGame);
  } catch (err) {
    res.status(400).json({ message: 'เพิ่มข้อมูลไม่สำเร็จ กรุณาตรวจสอบข้อมูล', error: err.message });
  }
});

// 4) PUT /api/games/:id — แก้ไขข้อมูล (Path Parameter)
app.put('/api/games/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'รูปแบบ ID ไม่ถูกต้อง' });
    }
    const { name, cat, price, players, img, emoji, bg, stock, sold } = req.body;
    const updated = await Game.findByIdAndUpdate(
      req.params.id,
      {
        name,
        cat,
        price: Number(price),
        players: players || 'ภาษาไทย',
        img: img || '',
        emoji: emoji || '🎲',
        bg: bg || 'linear-gradient(135deg,#ffb545,#ff6b4a)',
        stock: stock !== undefined ? Math.max(0, Number(stock)) : 0,
        sold: sold !== undefined ? Math.max(0, Number(sold)) : 0
      },
      { new: true, runValidators: true }
    );
    if (!updated) {
      return res.status(404).json({ message: 'ไม่พบข้อมูลเกมนี้' });
    }
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: 'แก้ไขข้อมูลไม่สำเร็จ', error: err.message });
  }
});

// 5) DELETE /api/games/:id — ลบข้อมูล (Path Parameter)
app.delete('/api/games/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'รูปแบบ ID ไม่ถูกต้อง' });
    }
    const deleted = await Game.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'ไม่พบข้อมูลเกมนี้' });
    }
    res.json({ message: 'ลบข้อมูลเรียบร้อยแล้ว', id: deleted._id });
  } catch (err) {
    res.status(500).json({ message: 'ลบข้อมูลไม่สำเร็จ', error: err.message });
  }
});

// เชื่อมต่อ MongoDB ก่อนเปิด Server
mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log('✅ เชื่อมต่อ MongoDB สำเร็จ');

    await Game.updateMany(
      { stock: { $exists: false } },
      { $set: { stock: 10 } }
    );
    await Game.updateMany(
      { sold: { $exists: false } },
      { $set: { sold: 0 } }
    );

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ เชื่อมต่อ MongoDB ไม่สำเร็จ:', err.message);
  });
