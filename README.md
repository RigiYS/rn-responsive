# RN-Responsive

**Ringkasan**
- Aplikasi contoh React Native / Expo yang menampilkan layout responsif untuk Mobile, Tablet, dan Large Tablet.
- Menunjukkan: breakpoint, orientasi-aware layout (landscape/portrait), dan ikon berwarna pada kartu fitur.

**Perubahan utama**
- Layout dan breakpoint: [app/index.tsx](app/index.tsx)
- Ikon menggunakan `@expo/vector-icons` (`MaterialCommunityIcons`) untuk pewarnaan dan skala responsif.

**Breakpoints**
- **Mobile**: width < 768
- **Tablet**: width >= 768
- **Large Tablet**: width >= 1024

Layout menyesuaikan jumlah kolom kartu dan ukuran ikon berdasarkan breakpoint dan orientasi (width > height dianggap landscape).

**Fitur**
- Kartu fitur dengan judul, deskripsi, dan ikon berwarna.
- Hero/banner yang berubah tata letak (vertikal/horizontal) berdasarkan lebar dan orientasi.
- Skala ikon responsif: ukuran ikon otomatis menyesuaikan `mobile/tablet/large-tablet` dan `portrait/landscape`.

**File penting**
- Kode utama: [app/index.tsx](app/index.tsx)

**Menjalankan proyek (lokal)**
1. Pasang dependensi:

```bash
npm install
```

2. Jalankan Metro / Expo:

```bash
npm start
# atau
npm run android
npm run ios
npm run web
```

Catatan: proyek menggunakan `expo` dan `@expo/vector-icons`.
# RN-Responsive

**Ringkasan**
- Aplikasi contoh React Native / Expo yang menampilkan layout responsif untuk Mobile, Tablet, dan Large Tablet.
- Menunjukkan: breakpoint, orientasi-aware layout (landscape/portrait), dan ikon berwarna pada kartu fitur.

**Perubahan utama**
- Layout dan breakpoint: [app/index.tsx](app/index.tsx)
- Ikon menggunakan `@expo/vector-icons` (`MaterialCommunityIcons`) untuk pewarnaan dan skala responsif.

**Breakpoints**
- **Mobile**: width < 768
- **Tablet**: width >= 768
- **Large Tablet**: width >= 1024

Layout menyesuaikan jumlah kolom kartu dan ukuran ikon berdasarkan breakpoint dan orientasi (width > height dianggap landscape).

**Fitur**
- Kartu fitur dengan judul, deskripsi, dan ikon berwarna.
- Hero/banner yang berubah tata letak (vertikal/horizontal) berdasarkan lebar dan orientasi.
- Skala ikon responsif: ukuran ikon otomatis menyesuaikan `mobile/tablet/large-tablet` dan `portrait/landscape`.

**File penting**
- Kode utama: [app/index.tsx](app/index.tsx)

**Menjalankan proyek (lokal)**
1. Pasang dependensi:

```bash
npm install
```

2. Jalankan Metro / Expo:

```bash
npm start
# atau
npm run android
npm run ios
npm run web
```

Catatan: proyek menggunakan `expo` dan `@expo/vector-icons`.

**Menjalankan di perangkat / emulator**
- Gunakan Metro/Expo devtools yang terbuka setelah `npm start`.

**Menambahkan/tampil screenshot**
- Berikut screenshot contoh (disimpan di `assets/images/screenshots/`):

![Mobile view](assets/images/screenshots/mobile.png)

![Tablet view](assets/images/screenshots/tablet.png)

![Large tablet view](assets/images/screenshots/large-tablet.png)

(Jika Anda ingin gambar yang lebih kecil di README, beri tahu saya dan saya akan menyesuaikan ukuran atau menambahkan versi thumbnail.)

**Tips pengembangan**
- Ganti ikon ke set lain dengan mengganti import dan nama ikon di `featureCards` (contoh: `Ionicons`, `FontAwesome`).
- Ubah breakpoint dengan menyesuaikan konstanta `BREAKPOINTS` di `app/index.tsx`.

**Git / remote**
- Mengganti origin remote (lebih aman):

```bash
git remote set-url origin https://github.com/<your-username>/<repo>.git
```

- Atau hapus lalu tambahkan ulang:

```bash
git remote remove origin
git remote add origin https://github.com/<your-username>/<repo>.git
```

- Untuk mendorong branch `main`:

```bash
git push -u origin main
```

**Lint & testing**
- Jalankan `npm run lint` bila tersedia.
- Uji tampilan di beberapa emulator/perangkat untuk memverifikasi responsive behaviour.

---

Saya bisa:
- Commit & push `README.md` ke remote sekarang.
- Ganti ikon ke library lain bila diinginkan.
