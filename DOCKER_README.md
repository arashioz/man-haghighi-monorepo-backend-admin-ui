# Mane Haghighi Monorepo - Docker Deployment

این پروژه شامل یک monorepo کامل با Backend API و Admin Panel است که با Docker و Docker Compose قابل اجرا می‌باشد.

## 🚀 Quick Start

### پیش‌نیازها
- Docker
- Docker Compose
- Make (اختیاری، برای استفاده از دستورات آسان)

### راه‌اندازی سریع

1. **کلون کردن پروژه:**
```bash
git clone <repository-url>
cd backend-admin-monorepo
```

2. **تنظیم متغیرهای محیطی:**
```bash
cp env.example .env
# فایل .env را ویرایش کنید
```

3. **اجرای پروژه:**
```bash
# با Make (آسان‌تر)
make deploy

# یا با Docker Compose مستقیم
docker-compose up -d
```

4. **دسترسی به سرویس‌ها:**
- Admin Panel: http://localhost:3001
- API: http://localhost:3000
- Nginx (Reverse Proxy): http://localhost:80

## 📁 ساختار پروژه

```
backend-admin-monorepo/
├── apps/
│   ├── api/                 # Backend API (Express + Prisma)
│   └── admin/               # Admin Panel (Next.js)
├── nginx/                   # Nginx configuration
├── docker-compose.yml       # Docker Compose configuration
├── Makefile                 # Management commands
└── env.example              # Environment variables template
```

## 🐳 سرویس‌ها

### 1. PostgreSQL Database
- **Port:** 5433
- **Database:** mane_haghighi_db
- **User:** postgres
- **Password:** postgres123

### 2. Backend API
- **Port:** 3000
- **Technology:** Node.js + Express + Prisma
- **Features:** Authentication, CRUD operations, File uploads

### 3. Admin Panel
- **Port:** 3001
- **Technology:** Next.js + React + Tailwind CSS
- **Features:** Dashboard, User management, Content management

### 4. Nginx Reverse Proxy
- **Port:** 80 (HTTP), 443 (HTTPS)
- **Features:** Load balancing, SSL termination, Static file serving

## ⚙️ مدیریت با Make

```bash
# نمایش تمام دستورات
make help

# شروع محیط توسعه
make dev

# ساخت و اجرای production
make deploy

# نمایش لاگ‌ها
make logs

# ریست کردن دیتابیس
make db-reset

# بررسی وضعیت سرویس‌ها
make status

# تمیز کردن منابع Docker
make clean
```

## 🔧 تنظیمات

### متغیرهای محیطی مهم

```env
# Database
POSTGRES_DB=mane_haghighi_db
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres123

# Ports
BACKEND_PORT=3000
ADMIN_PORT=3001
NGINX_PORT=80

# Security
JWT_SECRET=your-super-secret-jwt-key

# API URL for Admin
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### تنظیم SSL (اختیاری)

1. گواهی‌های SSL را در `nginx/ssl/` قرار دهید
2. در `nginx/nginx.conf` بخش SSL را فعال کنید
3. متغیرهای SSL را در `.env` تنظیم کنید

## 📊 مانیتورینگ

### Health Checks
```bash
# بررسی وضعیت سرویس‌ها
make health

# یا مستقیم
curl http://localhost:3000/health
curl http://localhost:3001
curl http://localhost:80/health
```

### Logs
```bash
# تمام لاگ‌ها
make logs

# لاگ سرویس خاص
make logs-backend
make logs-admin
make logs-postgres
make logs-nginx
```

## 🗄️ مدیریت دیتابیس

```bash
# اجرای migration ها
make db-migrate

# Seed کردن دیتابیس
make db-seed

# ریست کامل دیتابیس (⚠️ خطرناک!)
make db-reset

# دسترسی به دیتابیس
make shell-postgres
```

## 🚨 عیب‌یابی

### مشکلات رایج

1. **Port در حال استفاده:**
```bash
# بررسی پورت‌های در حال استفاده
lsof -i :3000
lsof -i :3001
lsof -i :80

# کشتن پروسه‌های در حال استفاده
sudo kill -9 <PID>
```

2. **مشکل در لود فونت‌ها:**
- مطمئن شوید فایل‌های فونت در `apps/admin/public/fonts/` موجود هستند
- بررسی کنید `globals.css` درست تنظیم شده

3. **مشکل در اتصال دیتابیس:**
```bash
# بررسی وضعیت PostgreSQL
make logs-postgres

# تست اتصال
make shell-postgres
```

### Logs مفید

```bash
# بررسی لاگ‌های خطا
docker-compose logs --tail=100 backend | grep ERROR
docker-compose logs --tail=100 admin | grep ERROR
docker-compose logs --tail=100 nginx | grep ERROR
```

## 🔄 به‌روزرسانی

```bash
# Pull آخرین تغییرات
git pull

# Rebuild و restart
make clean
make deploy
```

## 📝 نکات مهم

1. **امنیت:** حتماً `JWT_SECRET` را در production تغییر دهید
2. **Backup:** دیتابیس را به‌طور منظم backup کنید
3. **SSL:** در production حتماً از SSL استفاده کنید
4. **Monitoring:** لاگ‌ها را به‌طور منظم بررسی کنید

## 🆘 پشتیبانی

در صورت بروز مشکل:
1. لاگ‌ها را بررسی کنید: `make logs`
2. وضعیت سرویس‌ها را چک کنید: `make status`
3. Health check انجام دهید: `make health`
4. در صورت نیاز دیتابیس را ریست کنید: `make db-reset`
