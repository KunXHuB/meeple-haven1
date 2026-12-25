const mongoose = require('mongoose');

const MONGO_URI = 'mongodb+srv://xxemi331_db_user:GJyGULSIIG7lRVSj@cluster0.w1pingj.mongodb.net/';

const gameSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    cat: { type: String, required: true, enum: ['family', 'strategy', 'party', 'coop'] },
    price: { type: Number, required: true, min: 0 },
    players: { type: String, default: 'ภาษาไทย', trim: true },
    img: { type: String, default: '', trim: true },
    emoji: { type: String, default: '🎲', trim: true },
    bg: { type: String, default: 'linear-gradient(135deg,#ffb545,#ff6b4a)', trim: true }
  },
  { timestamps: true }
);

const Game = mongoose.model('Game', gameSchema);

const seedGames = [
  { name: "I Know…You Don't (TH) ใครไม่รู้", cat: "family", price: 621, img: "https://siamboardgames.com/wp-content/uploads/2026/10/i-know-500x500.png", emoji: "🤫", bg: "linear-gradient(135deg,#ffb545,#ff6b4a)" },
  { name: "Dawm of Democracy (TH/EN)", cat: "strategy", price: 855, img: "https://siamboardgames.com/wp-content/uploads/2026/07/dawn-of-democracy-500x500.webp", emoji: "🗳️", bg: "linear-gradient(135deg,#2dd4bf,#0e8a86)" },
  { name: "Inherit (TH/EN) คุณยายวรนาฎ", cat: "family", price: 765, img: "https://siamboardgames.com/wp-content/uploads/2026/07/inherit-500x500.webp", emoji: "👵", bg: "linear-gradient(135deg,#a78bfa,#5b21b6)" },
  { name: "Space Lab (TH) แล็บอวกาศ", cat: "family", price: 855, img: "https://siamboardgames.com/wp-content/uploads/2026/07/spacelab-500x500.webp", emoji: "🧪", bg: "linear-gradient(135deg,#f472b6,#9d174d)" },
  { name: "Botswana (TH) บอตสวานา", cat: "family", price: 990, img: "https://siamboardgames.com/wp-content/uploads/2026/06/botswana_cover-wrap-500x500.webp", emoji: "🐘", bg: "linear-gradient(135deg,#60a5fa,#1e40af)" },
  { name: "Emblems (TH) ศึกชิงบัลลังก์", cat: "family", price: 808, img: "https://siamboardgames.com/wp-content/uploads/2026/07/product-cover113-500x500.png", emoji: "👑", bg: "linear-gradient(135deg,#ffb545,#ff6b4a)" },
  { name: "Mansion of Madness: Path of the Serpent (TH)", cat: "coop", price: 2385, img: "https://siamboardgames.com/wp-content/uploads/2026/04/product-cover112-500x500.webp", emoji: "🐍", bg: "linear-gradient(135deg,#2dd4bf,#0e8a86)" },
  { name: "Castle Combo: Out of the Oubliette (TH)", cat: "family", price: 183, img: "https://siamboardgames.com/wp-content/uploads/2026/04/product-cover111-500x500.webp", emoji: "🏰", bg: "linear-gradient(135deg,#a78bfa,#5b21b6)" },
  { name: "For Sale Retheme (TH) บิดแล้วรวย", cat: "family", price: 792, img: "https://siamboardgames.com/wp-content/uploads/2026/02/product-cover110-500x500.webp", emoji: "🏠", bg: "linear-gradient(135deg,#f472b6,#9d174d)" },
  { name: "Zombie Kittens (TH) เหมียวซอมบี้", cat: "family", price: 760, img: "https://siamboardgames.com/wp-content/uploads/2026/01/product-cover108-500x500.png", emoji: "🧟", bg: "linear-gradient(135deg,#60a5fa,#1e40af)" },
  { name: "Gambler × Gamble!! (TH) ภารกิจ ปิด คาสิโน!!", cat: "party", price: 760, img: "https://siamboardgames.com/wp-content/uploads/2026/01/product-cover107-500x500.webp", emoji: "🎰", bg: "linear-gradient(135deg,#ffb545,#ff6b4a)" },
  { name: "Rebirth (TH) โลกใหม่", cat: "strategy", price: 1560, img: "https://siamboardgames.com/wp-content/uploads/2026/01/product-cover106-500x500.png", emoji: "🌍", bg: "linear-gradient(135deg,#2dd4bf,#0e8a86)" },
  { name: "Ramen Extreme (TH) ราเมน สุดขีด!", cat: "party", price: 385, img: "https://siamboardgames.com/wp-content/uploads/2025/11/product-cover70-1-scaled-1-500x500.webp", emoji: "🍜", bg: "linear-gradient(135deg,#a78bfa,#5b21b6)" },
  { name: "Get Bit (TH) ฉลามงับ", cat: "party", price: 525, img: "https://siamboardgames.com/wp-content/uploads/2025/11/product-cover30-scaled-1-500x500.webp", emoji: "🦈", bg: "linear-gradient(135deg,#f472b6,#9d174d)" },
  { name: "Superstore 3000 (TH) ซูเปอร์สโตร์ 3000", cat: "family", price: 1225, img: "https://siamboardgames.com/wp-content/uploads/2025/11/product-cover82-scaled-1-500x500.webp", emoji: "🛒", bg: "linear-gradient(135deg,#60a5fa,#1e40af)" },
  { name: "Coup (TH) เกมโค่นอำนาจ", cat: "party", price: 510, img: "https://siamboardgames.com/wp-content/uploads/2025/11/product-cover17-scaled-2-1024x1024.webp", emoji: "👑", bg: "linear-gradient(135deg,#ffb545,#ff6b4a)", players: "2-10 คน · 15 นาที" },
  { name: "Texas Hold It (TH) แบทเทิลรอเยี่ยล", cat: "party", price: 392, img: "https://siamboardgames.com/wp-content/uploads/2025/11/product-cover86-1-scaled-1-1024x1024.webp", emoji: "🤠", bg: "linear-gradient(135deg,#2dd4bf,#0e8a86)", players: "2-6 คน · 10-15 นาที" },
  { name: "Hollywood 1947 (TH) ฮอลลีวูด 1947", cat: "party", price: 760, img: "https://siamboardgames.com/wp-content/uploads/2026/06/10y-template-1x1-game_15-1024x1024.webp", emoji: "🎬", bg: "linear-gradient(135deg,#a78bfa,#5b21b6)", players: "1-9 คน · 20-40 นาที" },
  { name: "One Night Ultimate Werewolf (TH) หนึ่งคืนปริศนาเกมล่ามนุษย์หมาป่า", cat: "party", price: 595, img: "https://siamboardgames.com/wp-content/uploads/2025/11/product-cover61-scaled-1-1024x1024.webp", emoji: "🐺", bg: "linear-gradient(135deg,#f472b6,#9d174d)", players: "3-10 คน · 10 นาที" },
  { name: "Skull (TH) สกัล 2024", cat: "party", price: 595, img: "https://siamboardgames.com/wp-content/uploads/2025/11/product-cover74-scaled-1-500x500.webp", emoji: "💀", bg: "linear-gradient(135deg,#60a5fa,#1e40af)" }
];

async function runSeed() {
  try {
    await mongoose.connect(MONGO_URI);
    const count = await Game.countDocuments();
    if (count > 0) {
      console.log(`ℹ️ มีข้อมูลอยู่แล้ว ${count} รายการ (ข้ามการ seed)`);
    } else {
      await Game.insertMany(seedGames);
      console.log(`✅ เพิ่มข้อมูลตัวอย่างเรียบร้อย ${seedGames.length} เกม`);
    }
  } catch (err) {
    console.error('❌ Seed ไม่สำเร็จ:', err.message);
  } finally {
    await mongoose.disconnect();
  }
}

runSeed();