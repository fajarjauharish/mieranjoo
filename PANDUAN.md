# Panduan Mengelola Menu Digital RANJOO

Semua pengaturan menu ada di **dua file saja**:

- `products.js` : daftar produk (nama, harga, foto, kategori, stok)
- `config.js` : nomor WhatsApp, alamat, jam buka, logo

Anda tidak perlu menyentuh `index.html`, `style.css`, atau `script.js`.

> **Tips aman:** Buka file dengan **Notepad** atau (lebih nyaman) **VS Code** (gratis).
> Jangan hapus tanda kutip `" "`, koma `,`, atau kurung `{ }` yang ada. Satu koma yang hilang bisa membuat menu kosong.

---

## 1. Mengganti nama produk

Buka `products.js`, ubah tulisan di antara tanda kutip pada baris `name`.

**Sebelum**
```js
name: "Mie Ranjoo Original",
```
**Sesudah**
```js
name: "Mie Ranjoo Spesial",
```

## 2. Mengganti harga produk

Tulis angka saja, **tanpa** "Rp", titik, atau koma. Website otomatis menampilkan `Rp12.000`.

**Sebelum**
```js
price: 12000,
```
**Sesudah**
```js
price: 13500,
```
Tampil di website: **Rp13.500**

## 3. Mengganti gambar produk

1. Siapkan foto baru, misalnya `mie-pedas-baru.jpg` (lihat langkah 9 untuk cara upload ke `assets`).
2. Ubah baris `image`:

**Sebelum**
```js
image: "assets/mie-ranjoo-pedas.jpg",
```
**Sesudah**
```js
image: "assets/mie-pedas-baru.jpg",
```
Nama file harus **sama persis** (huruf besar/kecil dan ekstensi `.jpg`/`.png` berpengaruh). Hindari spasi pada nama file, gunakan tanda strip `-`.

**Saran foto:** rasio 4:3 (misalnya 800 x 600 piksel), ukuran di bawah 200 KB agar website cepat.

## 4. Menambah produk baru

Salin satu blok produk (dari `{` sampai `},`), tempel di bawah produk lain, lalu ubah isinya. `id` harus angka baru yang belum dipakai.

**Sebelum** (produk terakhir)
```js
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
```
**Sesudah** (tambahkan koma setelah `}` produk terakhir, lalu blok baru)
```js
  {
    id: 7,
    category: "minuman",
    name: "Es Teh Ranjoo",
    price: 5000,
    image: "assets/es-teh.jpg",
    description: "Teh segar dengan sentuhan manis yang pas",
    available: true
  },
  {
    id: 8,
    category: "minuman",
    name: "Es Jeruk",
    price: 7000,
    image: "assets/es-jeruk.jpg",
    description: "Jeruk peras segar",
    available: true
  }
];
```
Blok **terakhir tidak diberi koma** setelah `}`.

## 5. Menghapus produk

Hapus satu blok `{ ... },` secara utuh. Pastikan koma antar blok tetap benar.

**Sebelum**
```js
  { id: 2, ... },
  { id: 3, ... },
  { id: 4, ... }
```
**Sesudah** (produk id 3 dihapus)
```js
  { id: 2, ... },
  { id: 4, ... }
```

**Produk habis sementara?** Jangan dihapus, cukup ubah:
```js
available: false
```
Produk akan tampil abu-abu dengan label **HABIS** dan tombol pesan nonaktif. Ubah kembali ke `true` saat stok ada.

## 6. Memindahkan produk ke kategori lain

Ubah isi `category`. Hanya tiga kode ini yang dikenali:

- `"mie-ranjoo"`
- `"dimsum"`
- `"minuman"`

**Sebelum**
```js
category: "dimsum",
```
**Sesudah**
```js
category: "mie-ranjoo",
```

## 7. Mengganti nomor WhatsApp

Buka `config.js`. Awali dengan **62**, tanpa `+`, tanpa `0` di depan, tanpa spasi atau tanda hubung.

| Nomor biasa | Tulis di config.js |
|---|---|
| 0812-3456-7890 | `6281234567890` |
| 0857 1111 2222 | `6285711112222` |

**Sebelum**
```js
whatsappNumber: "6281234567890",
```
**Sesudah**
```js
whatsappNumber: "6285711112222",
```
Di `config.js` Anda juga bisa mengubah `address`, `openingHours`, `instagram`, dan kalimat pembuka pesan (`orderGreeting`).

## 8. Mengganti logo kedai

1. Siapkan logo berbentuk persegi (misalnya 256 x 256 piksel), format PNG, beri nama `logo.png`.
2. Timpa file `assets/logo.png` yang lama dengan file baru.

Jika nama file logo berbeda, ubah di `config.js`:
```js
logo: "assets/logo-ranjoo.png",
```
Foto besar di bagian pembuka (hero) diganti dengan cara sama lewat `heroImage: "assets/hero.jpg"`.

## 9. Mengunggah gambar ke folder assets

**Lewat GitHub (tanpa install apa pun):**

1. Buka repository Anda di github.com, klik folder **assets**.
2. Klik **Add file** lalu **Upload files**.
3. Seret foto ke halaman, tunggu selesai.
4. Klik **Commit changes** (tombol hijau).

Jika nama file sama dengan yang lama, foto otomatis tertimpa.

**Lewat komputer:** salin foto ke folder `ranjoo-menu/assets`, lalu unggah ulang ke GitHub seperti di atas.

## 10. Mengunggah ke GitHub dan mengaktifkan GitHub Pages

**A. Membuat repository**

1. Daftar/masuk di [github.com](https://github.com).
2. Klik tanda **+** di kanan atas, lalu **New repository**.
3. Isi nama, misalnya `ranjoo-menu`. Pilih **Public**. Klik **Create repository**.

**B. Mengunggah file**

1. Ekstrak file ZIP di komputer.
2. Di halaman repository, klik **uploading an existing file**.
3. Buka folder hasil ekstrak, pilih **isi** folder (`index.html`, `style.css`, `script.js`, `products.js`, `config.js`, dan folder `assets`), lalu seret ke halaman GitHub.
   Pastikan `index.html` berada di **paling luar**, bukan di dalam sub-folder.
4. Klik **Commit changes**.

**C. Mengaktifkan GitHub Pages**

1. Buka tab **Settings** di repository.
2. Pilih **Pages** di menu kiri.
3. Pada **Build and deployment**, di bagian **Source** pilih **Deploy from a branch**.
4. Pada **Branch** pilih **main** dan folder **/ (root)**, lalu klik **Save**.
5. Tunggu 1 sampai 3 menit, lalu muat ulang halaman Settings > Pages. Alamat website akan muncul, biasanya:
   `https://NAMA-GITHUB-ANDA.github.io/ranjoo-menu/`

**Setiap kali mengubah menu:** edit `products.js` langsung di GitHub (klik file, ikon pensil, ubah, **Commit changes**). Website ikut berubah dalam 1 sampai 2 menit. Jika tampilan belum berubah, tekan **Ctrl+F5** (atau tarik layar ke bawah di HP).

---

## Jika ada masalah

| Masalah | Penyebab umum |
|---|---|
| Menu kosong semua | Ada koma/kurung/kutip yang hilang di `products.js` |
| Foto tidak muncul | Nama file di `image` tidak sama persis dengan file di `assets` |
| Tombol WhatsApp salah nomor | Nomor di `config.js` belum diawali 62 |
| Perubahan belum terlihat | Tunggu 1 sampai 2 menit, lalu tekan Ctrl+F5 |
| Produk tidak tampil | Kode `category` salah ketik (harus persis `mie-ranjoo`, `dimsum`, atau `minuman`) |

---

## Bonus: mengganti warna website

Buka `style.css`, lihat bagian paling atas (`:root`). Cukup ganti kode warna di sana:

```css
--accent: #e10600;   /* merah utama (tombol, harga) */
--yellow: #ffc400;   /* kuning (aksen, nama kedai) */
--brown:  #111111;   /* hitam (header, footer, teks) */
--cream:  #fff8e1;   /* warna latar halaman */
```
Kode warna bisa dicari di Google dengan kata kunci "color picker".
