## Requirements
- **Framework:** Laravel 12.x
- **Language:** PHP 8.5.x
- **Database:** MySQL

---
## Local Setup

Ikuti langkah-langkah berikut untuk menjalankan proyek di lingkungan lokal Anda:

#### 1. Clone Repositori
```bash
git clone https://github.com/mochammadsk/anemone-skill-test.git
cd anemone-skill-test
```

#### 2. Install Depedency
```bash
composer install
npm install
```

#### 3. Konfigurasi Environment
```bash
cp .env.example .env
```

#### 4. Setup Aplikasi
```bash
php artisan key:generate
php artisan migrate --seed
```

#### 5. Jalankan Server
Terminal 1 (Backend)
```bash
php artisan serve
```
Terminal 2 (Frontend)
```bash
npm run dev
```
Akses melalui http://127.0.0.1:8000

