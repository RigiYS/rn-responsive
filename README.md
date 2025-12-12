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
- Untuk menambahkan screenshot ke repo, taruh file gambar di `assets/images/screenshots/` dan tambahkan markdown seperti:

```md
![Mobile view](assets/images/screenshots/mobile.png)
![Tablet view](assets/images/screenshots/tablet.png)
![Large tablet view](assets/images/screenshots/large-tablet.png)
```

(Screenshot contoh disediakan sebagai lampiran di sesi ini; untuk menyimpannya di repo, unduh dan tempatkan ke folder di atas.)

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
- Menambahkan screenshot ke repo jika Anda unggah file atau beri lokasi.
- Ganti ikon ke library lain bila diinginkan.
# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
