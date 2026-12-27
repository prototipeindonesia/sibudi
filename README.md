# SIBUDI — Sistem Buku Digital (Demo)

Demo aplikasi web mobile-first dan responsif untuk konsep SIBUDI berdasarkan materi referensi yang diberikan.

## Cara menjalankan dari HP
1. Ekstrak ZIP ini.
2. Unggah seluruh isi folder `sibudi-demo` ke repository GitHub (bukan file ZIP-nya saja).
3. Buka **Settings → Pages** pada repository.
4. Pada **Build and deployment**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
5. Tunggu proses deploy, lalu buka URL GitHub Pages dari HP.

## Fitur demo
- Navigasi bawah khusus HP: Beranda, Transaksi, Kantong, Paspor, dan Profil.
- Halaman Profil untuk melihat dan mengubah data pribadi serta data usaha.
- Dashboard ringkasan pemasukan, pengeluaran, arus kas, dan kebiasaan pencatatan.
- Tambah transaksi dan pencarian/filter transaksi.
- Tiga kantong: Usaha, Pribadi (prive), dan Cadangan.
- Status dokumentasi: Catatan Mandiri, Bukti Pendukung, Terkonfirmasi.
- Simulasi QR validasi dua arah (belum terhubung ke pemasok/kamera).
- Paspor Jejak Usaha dan ekspor melalui fitur Print/Save as PDF browser.
- Simulasi Smart Analytical Readiness dengan perubahan penjualan, kenaikan biaya bahan baku, dan cicilan.

## Logo
Aplikasi memanggil `assets/logosibudi.png`. File yang disertakan adalah logo placeholder agar demo langsung tampil. Jika sudah memiliki logo resmi, ganti file tersebut dengan logo resmi bernama **logosibudi.png** tanpa mengubah nama/path.

## Catatan penting
- Data transaksi disimpan di `localStorage` browser pada perangkat yang digunakan.
- Ini adalah prototipe front-end. Belum ada server, login sungguhan, sinkronisasi antarperangkat, database, unggah bukti file, pembacaan QR kamera, atau validasi pemasok secara nyata.
- Angka awal, nama usaha, dan skor kesiapan merupakan data ilustrasi untuk demo, bukan data usaha nyata atau keputusan kelayakan kredit.
- Koneksi Google Fonts memerlukan internet; aplikasi tetap menggunakan font fallback jika offline.
