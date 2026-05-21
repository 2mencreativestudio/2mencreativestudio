# 🚀 Quick Start Guide - Backend API

## Your backend is now READY TO RUN

### ✅ What's Been Created

1. **Models** (7 database tables):
   - User
   - SiteSetting
   - PortfolioProject
   - Skill
   - ServicePackage
   - Testimonial
   - ContactSubmission

2. **Controllers**:
   - PublicController (handles all frontend requests)

3. **Routes**:
   - `/api/settings` - Get site settings
   - `/api/portfolio` - Get portfolio projects
   - `/api/skills` - Get skills
   - `/api/services` - Get services
   - `/api/testimonials` - Get testimonials
   - `/api/contact` - Submit contact form (POST)

4. **Express App** with:
   - CORS enabled
   - Error handling
   - JSON parsing
   - Security headers

## 📋 Setup Steps

### 1. Install PostgreSQL

If you don't have PostgreSQL installed:

**Windows:**

```
Download from: https://www.postgresql.org/download/windows/
```

After installation, create a database:

```bash
psql -U postgres
CREATE DATABASE portfolio_db;
\q
```

### 2. Configure Environment

Edit `backend/.env` (copy from `.env.example`):

```env
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/portfolio_db
PORT=5000
JWT_SECRET=your-secret-key
NODE_ENV=development
```

### 3. Install Dependencies

```bash
cd backend
npm install
```

### 4. Seed Sample Data

```bash
node seed.js
```

This will create tables and add sample:

- 3 Portfolio projects
- 10 Skills
- 3 Service packages
- 3 Testimonials
- Site settings

### 5. Start the Server

```bash
npm start
```

You should see:

```
✅ Database connection established successfully.
✅ Database synchronized
🚀 Server running on port 5000 in development mode
```

### 6. Test the API

Open your browser or use curl:

```bash
# Test settings
http://localhost:5000/api/settings

# Test portfolio
http://localhost:5000/api/portfolio

# Test skills
http://localhost:5000/api/skills
```

## 🔗 Connect Your HTML Site

### Update `index.html`

Replace the `data.js` script with `api.js`:

```html
<!-- OLD -->
<!-- <script src="js/data.js"></script> -->

<!-- NEW -->
<script src="js/api.js"></script>
```

### Update `js/main.js`

Modify the DOMContentLoaded event:

```javascript
document.addEventListener('DOMContentLoaded', async () => {
  // Wait for API to load data
  await window.api.init();
  
  // Then initialize everything
  initPortfolio();
  initTestimonials();
  initContactForm();
  initAnimations();
});
```

### Add CORS to `.env` (if needed)

```env
CORS_ORIGINS=http://localhost:8080,file://
```

The `file://` allows your local HTML file to access the API.

## 🎯 What You Can Do Now

1. **View Sample Data**: Open <http://localhost:5000/api/portfolio>
2. **Test Contact Form**: POST to <http://localhost:5000/api/contact>
3. **Add More Data**: Use the admin dashboard (coming soon) or manually via database

## 🐛 Troubleshooting

**Error: "Unable to connect to database"**

- Check PostgreSQL is running
- Verify credentials in `.env`
- Ensure database `portfolio_db` exists

**Error: "Port 5000 already in use"**

- Change `PORT=5001` in `.env`

**CORS errors from HTML**

- Add your file path to `CORS_ORIGINS` in `.env`
- Or serve HTML via a local server (e.g., `npx http-server`)

## 🎉 You're All Set

Your backend API is now fully functional and ready to serve your portfolio content!

Next steps:

- Build the admin dashboard to manage content
- Deploy to production (Heroku, Railway, etc.)
- Add authentication for admin routes
