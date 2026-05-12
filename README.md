# 🐔 AgroScan (TernakScan)

> *"Timbang Sekali, Catat Otomatis"*

AgroScan adalah solusi digital modern berupa aplikasi *mobile* yang dirancang khusus untuk peternak (ayam, kambing, sapi). Aplikasi ini memungkinkan peternak menimbang dan mencatat berat hewan secara otomatis melalui deteksi angka di layar timbangan menggunakan OCR (*Optical Character Recognition*) via kamera *smartphone*.

---

## 🎯 Visi & Fitur Utama

- **Otomatisasi Pencatatan**: Menghapus kebutuhan mencatat manual di kertas yang rentan hilang atau rusak.
- **Smart Camera Scanner**: Cukup arahkan kamera ke timbangan digital, aplikasi akan mendeteksi angka berat menggunakan teknologi OCR.
- **Manajemen Hewan Ternak**: Pengelompokan data berdasarkan kandang, jenis hewan, dan pelacakan riwayat pertumbuhan.
- **Offline Mode First**: Peternak dapat memindai timbangan meskipun tidak ada koneksi internet di kandang (sinkronisasi otomatis saat *online*).

---

## 📱 Arsitektur Aplikasi

Proyek AgroScan dibangun menggunakan *stack* teknologi yang modern dan memiliki performa tinggi.

### 1. Frontend (Mobile App)
Aplikasi dibangun menggunakan ekosistem React Native untuk menargetkan pengguna Android & iOS dari satu basis kode.
- **Framework**: React Native dengan Expo SDK.
- **Bahasa**: TypeScript.
- **Fitur Kamera**: `expo-camera` untuk akses kamera perangkat.
- **State Management**: `zustand`.
- **Navigasi**: `@react-navigation/native-stack`.
- **Desain UI/UX**: Tema utama berfokus pada warna **Orange (#F97316)** yang melambangkan energi dan agrikultur.

### 2. Backend (API Server)
Sisi *server* menggunakan Golang untuk menjamin kecepatan pemrosesan data (termasuk OCR) dan skalabilitas.
- **Framework & Bahasa**: Golang 1.22+ dengan framework web Gin (`gin-gonic/gin`).
- **Database**: PostgreSQL 16 yang diakses menggunakan GORM.
- **Pemrosesan Gambar**: Ekstraksi angka berat menggunakan algoritma deteksi teks (*Regex/OCR Engine*).
- **Infrastruktur**: Docker & Docker Compose (termasuk Redis dan MinIO).

---

## 🚀 Cara Menjalankan Proyek Secara Lokal

Pastikan Anda telah menginstal [Node.js](https://nodejs.org/), [Go](https://golang.org/), dan [Expo Go](https://expo.dev/client) di perangkat *mobile* Anda.

### 1. Jalankan Backend (Go)
```bash
cd backend
go run cmd/server/main.go
```
*API akan berjalan di `http://localhost:8080`*

### 2. Jalankan Frontend (React Native / Expo)
Buka terminal baru:
```bash
cd frontend
npm start
```
*Scan QR Code yang muncul di terminal menggunakan aplikasi **Expo Go** pada HP Anda untuk menguji fitur kamera secara langsung.*

---

## 🛠️ Roadmap Pengembangan

- [x] Inisialisasi Repositori Frontend & Backend
- [x] Pembuatan UI/UX Camera Scanner Screen
- [x] Backend endpoint untuk simulasi OCR dan Database Struct
- [ ] Implementasi Halaman Home / Dashboard
- [ ] Integrasi Grafik Pertumbuhan dengan `victory-native`
- [ ] Ekspor Laporan via PDF/CSV & Integrasi *Share* WhatsApp

---
*Dibuat untuk memudahkan Peternak Indonesia dengan Teknologi 🇮🇩*
