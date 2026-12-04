# LUNARIA — Everyday, Elevated

Toko demo fashion dengan katalog produk, pencarian, favorit, detail produk, keranjang, kode promo, checkout, bukti transaksi, riwayat pesanan, dan panel traffic test untuk backend.

## Isi folder
- `index.html`, `style.css`, `app.js` — tampilan toko (frontend)
- `server_gagal.py` — backend awal (tidak skalabel, untuk demo kegagalan)
- `server_sukses.py` — backend perbaikan (antrean + SQLite WAL)
- `requirements.txt` — dependensi Python
- `nusawear_gagal.db`, `nusawear_sukses.db` — database SQLite (dibuat otomatis jika dihapus)

## Menjalankan
1. Pastikan Python 3.10+ terpasang.
2. Buka terminal di folder ini, lalu: `python -m pip install -r requirements.txt`
3. Frontend: `python -m http.server 5500`
4. Terminal kedua, backend mode awal: `python -m uvicorn server_gagal:app --host 127.0.0.1 --port 8000`
5. Buka `http://127.0.0.1:5500`
6. Mode perbaikan: hentikan server dengan Ctrl+C, lalu `python -m uvicorn server_sukses:app --host 127.0.0.1 --port 8000`

## Catatan
- Kode promo: `LUNARIA10` (diskon 10%), `ONGKIRFREE` (gratis ongkir).
- Jika backend tidak aktif, checkout tetap berhasil dan pesanan dicatat di browser.
- Ganti `WA_NUMBER` dan nomor rekening BCA di `app.js` dengan data toko Anda.
- Foto produk dimuat dari internet. Checkout dan pembayaran adalah simulasi.
