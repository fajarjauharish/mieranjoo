/* =====================================================
   products.js  -  DATA SEMUA PRODUK RANJOO
   Kelola menu hanya dari file ini.

   Kode kategori yang boleh dipakai:
     "mie-ranjoo"  |  "dimsum"  |  "minuman"

   Setiap produk ditulis di antara { }, dipisah koma.
   available: true  -> produk tersedia
   available: false -> produk tampil dengan label "Habis"
   ===================================================== */

const products = [
  /* ---------- MIE RANJOO ---------- */
  {
    id: 1,
    category: "mie-ranjoo",
    name: "Mie Ranjoo Original",
    price: 12000,
    image: "assets/mie-ranjoo-original.jpg",
    description: "Mie lezat dengan racikan bumbu khas Ranjoo",
    available: true
  },
  {
    id: 2,
    category: "mie-ranjoo",
    name: "Mie Ranjoo Pedas",
    price: 14000,
    image: "assets/mie-ranjoo-pedas.jpg",
    description: "Mie dengan sambal spesial untuk pecinta pedas",
    available: true
  },
  {
    id: 3,
    category: "mie-ranjoo",
    name: "Mie Ranjoo Ayam Suwir",
    price: 16000,
    image: "assets/mie-ranjoo-ayam.jpg",
    description: "Mie dengan topping ayam suwir gurih",
    available: false
  },

  /* ---------- DIMSUM ---------- */
  {
    id: 4,
    category: "dimsum",
    name: "Dimsum Ayam",
    price: 15000,
    image: "assets/dimsum-ayam.jpg",
    description: "Dimsum ayam dengan tekstur lembut",
    available: true
  },
  {
    id: 5,
    category: "dimsum",
    name: "Dimsum Udang",
    price: 18000,
    image: "assets/dimsum-udang.jpg",
    description: "Dimsum isi udang segar, juicy di setiap gigitan",
    available: true
  },

  /* ---------- MINUMAN ---------- */
  {
    id: 6,
    category: "minuman",
    name: "Palm Sugar Latte",
    price: 13000,
    image: "assets/palm-sugar-latte.jpg",
    description: "Kopi susu dengan gula aren",
    available: true
  },
  {
    id: 7,
    category: "minuman",
    name: "Es Teh Ranjoo",
    price: 5000,
    image: "assets/es-teh.jpg",
    description: "Teh segar dengan sentuhan manis yang pas",
    available: true
  }
];
