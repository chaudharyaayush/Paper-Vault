# Question Paper Portal - Complete Deployment & Integration Guide

## 📋 Table of Contents
1. [What Needs to be Added](#what-needs-to-be-added)
2. [Recommended Tech Stack](#recommended-tech-stack)
3. [Database Setup](#database-setup)
4. [Backend API Setup](#backend-api-setup)
5. [File Storage Setup](#file-storage-setup)
6. [Authentication & Security](#authentication--security)
7. [Environment Configuration](#environment-configuration)
8. [Deployment Steps](#deployment-steps)
9. [Post-Deployment Monitoring](#post-deployment-monitoring)

---

## 🎯 What Needs to be Added

### Essential Components (Critical for Production)

| Component | Purpose | Current Status |
|-----------|---------|-----------------|
| **Database** | Store papers, users, uploads | ❌ Missing |
| **Backend API** | Handle file uploads, auth, CRUD | ❌ Missing |
| **File Storage** | Store uploaded PDFs | ❌ Missing |
| **User Authentication** | Secure admin login | ⚠️ Basic password only |
| **Email Verification** | Confirm user identity | ❌ Missing |
| **API Rate Limiting** | Prevent abuse | ❌ Missing |
| **HTTPS/SSL** | Secure connection | ❌ Missing |
| **Error Tracking** | Monitor bugs (Sentry) | ❌ Missing |
| **Analytics** | Track user behavior | ❌ Missing |
| **Backup System** | Data redundancy | ❌ Missing |

### Optional but Recommended

| Component | Purpose |
|-----------|---------|
| **Search Engine** | ElasticSearch for fast PDF search |
| **Caching** | Redis for performance |
| **CDN** | CloudFlare for fast delivery |
| **Admin Dashboard** | Analytics & management |
| **Mobile App** | iOS/Android versions |

---

## 🛠️ Recommended Tech Stack

### **Option 1: Most Affordable & Simple** (Recommended for MVP)
```
Frontend:     React + Tailwind CSS (Already done)
Backend:      Node.js + Express
Database:     PostgreSQL (via Supabase)
File Storage: Supabase Storage / Firebase Storage
Hosting:      Vercel (Frontend) + Railway/Render (Backend)
Auth:         Supabase Auth / Firebase Auth
Cost:         ~$10-30/month
Setup Time:   2-3 hours
```

### **Option 2: Enterprise Grade**
```
Frontend:     React + TypeScript + Redux
Backend:      Node.js + NestJS / Python + FastAPI
Database:     PostgreSQL + Redis
File Storage: AWS S3
Hosting:      AWS EC2 / Google Cloud
Auth:         Auth0 / Okta
Cost:         ~$50-200/month
Setup Time:   1-2 days
```

### **Option 3: Fully Serverless (Easiest)**
```
Frontend:     Next.js (combining frontend + API routes)
Database:     Firebase Firestore
File Storage: Firebase Storage
Hosting:      Vercel
Auth:         Firebase Auth
Cost:         ~$5-20/month (pay as you go)
Setup Time:   1-2 hours
```

**I'll provide setup for Option 1 (Node.js + Supabase) - Best balance of simplicity & features**

---

## 📊 Database Setup

### Step 1: Create Supabase Account

1. Go to https://supabase.com
2. Click "Start your project" → Sign up with email
3. Create a new project:
   - Project name: `question-paper-portal`
   - Database password: Store securely (32+ chars)
   - Region: Select closest to your location
4. Wait 2-3 minutes for deployment

### Step 2: Database Schema

**Copy-paste this SQL into Supabase SQL Editor:**

```sql
-- Create enum types
CREATE TYPE user_role AS ENUM ('student', 'admin', 'faculty');
CREATE TYPE exam_type AS ENUM ('end-semester', 'mid-semester', 'internal');

-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(255),
  role user_role DEFAULT 'student',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Departments table
CREATE TABLE departments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) UNIQUE NOT NULL,
  code VARCHAR(10) UNIQUE NOT NULL,
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Courses table
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(150) NOT NULL,
  code VARCHAR(20) UNIQUE NOT NULL,
  department_id UUID NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
  duration_years INT DEFAULT 4,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(code, department_id)
);

-- Subjects table
CREATE TABLE subjects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(150) NOT NULL,
  code VARCHAR(20) NOT NULL,
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  semester INT NOT NULL CHECK (semester >= 1 AND semester <= 8),
  credits INT DEFAULT 3,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(code, course_id)
);

-- Question Papers table
CREATE TABLE question_papers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_id UUID NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  exam_year INT NOT NULL,
  exam_type exam_type NOT NULL,
  semester INT NOT NULL,
  file_path VARCHAR(500) NOT NULL,
  file_url VARCHAR(500),
  file_size_bytes INT,
  file_hash VARCHAR(64),
  uploaded_by UUID NOT NULL REFERENCES users(id),
  download_count INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(subject_id, exam_year, exam_type, semester)
);

-- Download History table (for analytics)
CREATE TABLE download_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  paper_id UUID NOT NULL REFERENCES question_papers(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  ip_address VARCHAR(45),
  user_agent TEXT,
  downloaded_at TIMESTAMP DEFAULT NOW()
);

-- Admin Audit Log table
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  action VARCHAR(100) NOT NULL,
  entity_type VARCHAR(50),
  entity_id UUID,
  old_values JSONB,
  new_values JSONB,
  ip_address VARCHAR(45),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_question_papers_subject_id ON question_papers(subject_id);
CREATE INDEX idx_question_papers_exam_year ON question_papers(exam_year);
CREATE INDEX idx_question_papers_created_at ON question_papers(created_at);
CREATE INDEX idx_download_history_paper_id ON download_history(paper_id);
CREATE INDEX idx_download_history_downloaded_at ON download_history(downloaded_at);
CREATE INDEX idx_subjects_course_id ON subjects(course_id);
CREATE INDEX idx_courses_department_id ON courses(department_id);
CREATE INDEX idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to question_papers
CREATE TRIGGER update_question_papers_updated_at
BEFORE UPDATE ON question_papers
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data
INSERT INTO departments (name, code, description) VALUES
  ('Engineering', 'ENG', 'Engineering Department'),
  ('Management', 'MGMT', 'Management Department'),
  ('Science', 'SCI', 'Science Department');

INSERT INTO courses (name, code, department_id, duration_years) VALUES
  ('B.Tech Computer Science', 'CSE-001', (SELECT id FROM departments WHERE code = 'ENG'), 4),
  ('B.Tech Electronics', 'ECE-001', (SELECT id FROM departments WHERE code = 'ENG'), 4),
  ('B.Tech Mechanical', 'MECH-001', (SELECT id FROM departments WHERE code = 'ENG'), 4);

INSERT INTO subjects (name, code, course_id, semester, credits) VALUES
  ('Computer Networks', 'CS306', (SELECT id FROM courses WHERE code = 'CSE-001'), 6, 3),
  ('Operating Systems', 'CS307', (SELECT id FROM courses WHERE code = 'CSE-001'), 6, 4),
  ('Database Management', 'CS308', (SELECT id FROM courses WHERE code = 'CSE-001'), 6, 3),
  ('Web Technologies', 'CS309', (SELECT id FROM courses WHERE code = 'CSE-001'), 6, 3),
  ('Data Structures', 'CS310', (SELECT id FROM courses WHERE code = 'CSE-001'), 5, 4);
```

### Step 3: Get Supabase Credentials

1. In Supabase dashboard → Settings → API
2. Copy:
   - `Project URL`
   - `anon public` key
   - `service_role` key (keep secret!)
3. Store in `.env` file (see Environment Configuration)

---

## 🚀 Backend API Setup

### Step 1: Create Node.js Project

```bash
# Create project directory
mkdir qp-portal-backend
cd qp-portal-backend

# Initialize Node project
npm init -y

# Install dependencies
npm install express cors dotenv multer bcryptjs jsonwebtoken supabase axios nodemon helmet compression

# Install dev dependencies
npm install --save-dev nodemon

# Create folder structure
mkdir routes controllers middleware utils config
```

### Step 2: Create `.env` File

```env
# Server
PORT=5000
NODE_ENV=development

# Supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Admin credentials
ADMIN_EMAIL=admin@qpportal.com
ADMIN_PASSWORD=secure-password-here

# JWT
JWT_SECRET=your-jwt-secret-key-min-32-chars-long
JWT_EXPIRY=7d

# File uploads
MAX_FILE_SIZE=20971520
UPLOAD_DIR=./uploads

# CORS
CORS_ORIGIN=http://localhost:3000,https://yourdomain.com

# Email (optional, for notifications)
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password

# Analytics
SENTRY_DSN=https://your-sentry-key
```

### Step 3: Create Backend Server

Create `server.js`:

```javascript
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const helmet = require('helmet');
const compression = require('compression');

dotenv.config();

const app = express();

// Middleware
app.use(helmet());
app.use(compression());
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(','),
  credentials: true
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/papers', require('./routes/papers'));
app.use('/api/subjects', require('./routes/subjects'));
app.use('/api/departments', require('./routes/departments'));
app.use('/api/admin', require('./routes/admin'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV}`);
});
```

### Step 4: Create Authentication Routes

Create `routes/auth.js`:

```javascript
const express = require('express');
const router = express.Router();
const { createClient } = require('@supabase/supabase-js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Admin Login
router.post('/admin-login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    // Get user from database
    const { data: users, error: queryError } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .eq('role', 'admin')
      .single();

    if (queryError || !users) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Verify password
    const passwordValid = await bcrypt.compare(password, users.password_hash);
    if (!passwordValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: users.id, email: users.email, role: users.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRY }
    );

    res.json({
      success: true,
      token,
      user: {
        id: users.id,
        email: users.email,
        name: users.full_name,
        role: users.role
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Admin Logout
router.post('/logout', (req, res) => {
  // Token invalidation handled on client side
  res.json({ success: true, message: 'Logged out successfully' });
});

module.exports = router;
```

### Step 5: Create Paper Upload Route

Create `routes/papers.js`:

```javascript
const express = require('express');
const router = express.Router();
const multer = require('multer');
const { createClient } = require('@supabase/supabase-js');
const crypto = require('crypto');
const { authMiddleware } = require('../middleware/auth');

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE) },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files allowed'), false);
    }
  }
});

// Upload paper
router.post('/upload', authMiddleware, upload.single('file'), async (req, res) => {
  try {
    const { subject_id, exam_year, exam_type, semester } = req.body;

    if (!subject_id || !exam_year || !exam_type || !semester) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Generate unique file name
    const fileHash = crypto.randomBytes(16).toString('hex');
    const fileName = `${subject_id}/${exam_year}/${fileHash}.pdf`;

    // Upload to Supabase Storage
    const { data: storageData, error: uploadError } = await supabase
      .storage
      .from('question-papers')
      .upload(fileName, req.file.buffer, {
        contentType: 'application/pdf',
        cacheControl: '3600',
        upsert: false
      });

    if (uploadError) {
      return res.status(500).json({ error: uploadError.message });
    }

    // Get public URL
    const { data: { publicUrl } } = supabase
      .storage
      .from('question-papers')
      .getPublicUrl(fileName);

    // Save metadata to database
    const { data: paper, error: dbError } = await supabase
      .from('question_papers')
      .insert({
        subject_id,
        exam_year: parseInt(exam_year),
        exam_type,
        semester: parseInt(semester),
        file_path: fileName,
        file_url: publicUrl,
        file_size_bytes: req.file.size,
        file_hash: fileHash,
        uploaded_by: req.userId
      })
      .select()
      .single();

    if (dbError) {
      // Delete uploaded file if DB insert fails
      await supabase.storage.from('question-papers').remove([fileName]);
      return res.status(500).json({ error: dbError.message });
    }

    // Log audit
    await logAudit(req.userId, 'UPLOAD_PAPER', 'question_papers', paper.id, null, paper);

    res.json({ success: true, paper });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all papers
router.get('/list', async (req, res) => {
  try {
    const { subject_id, exam_year, semester } = req.query;

    let query = supabase
      .from('question_papers')
      .select(`
        *,
        subject:subjects(name, code, course:courses(name, department:departments(name)))
      `)
      .eq('is_active', true);

    if (subject_id) query = query.eq('subject_id', subject_id);
    if (exam_year) query = query.eq('exam_year', parseInt(exam_year));
    if (semester) query = query.eq('semester', parseInt(semester));

    const { data, error } = await query.order('created_at', { ascending: false });

    if (error) return res.status(500).json({ error: error.message });

    res.json({ success: true, papers: data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete paper
router.delete('/:paperId', authMiddleware, async (req, res) => {
  try {
    const { paperId } = req.params;

    // Get paper details
    const { data: paper, error: getError } = await supabase
      .from('question_papers')
      .select('*')
      .eq('id', paperId)
      .single();

    if (getError) return res.status(404).json({ error: 'Paper not found' });

    // Delete from storage
    await supabase.storage.from('question-papers').remove([paper.file_path]);

    // Mark as inactive in database
    const { error: deleteError } = await supabase
      .from('question_papers')
      .update({ is_active: false })
      .eq('id', paperId);

    if (deleteError) return res.status(500).json({ error: deleteError.message });

    // Log audit
    await logAudit(req.userId, 'DELETE_PAPER', 'question_papers', paperId, paper, null);

    res.json({ success: true, message: 'Paper deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

async function logAudit(userId, action, entityType, entityId, oldValues, newValues) {
  await supabase.from('audit_logs').insert({
    user_id: userId,
    action,
    entity_type: entityType,
    entity_id: entityId,
    old_values: oldValues,
    new_values: newValues
  });
}

module.exports = router;
```

---

## 💾 File Storage Setup

### Using Supabase Storage (Included)

1. In Supabase dashboard → Storage
2. Create new bucket: `question-papers`
3. Settings:
   - Public bucket: YES
   - Max file size: 20 MB
4. Enable CORS (should be automatic)

### Using AWS S3 (Alternative - more expensive)

```javascript
// routes/papers.js (AWS S3 version)
const AWS = require('aws-sdk');

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY,
  secretAccessKey: process.env.AWS_SECRET_KEY,
  region: process.env.AWS_REGION
});

const params = {
  Bucket: process.env.AWS_BUCKET_NAME,
  Key: fileName,
  Body: req.file.buffer,
  ContentType: 'application/pdf',
  ACL: 'public-read'
};

s3.upload(params, (err, data) => {
  if (err) throw err;
  const fileUrl = data.Location;
  // Save to database...
});
```

---

## 🔐 Authentication & Security

### Update Frontend to Use Real API

Create `config/api.js` in React project:

```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const apiCall = async (endpoint, options = {}) => {
  const token = localStorage.getItem('authToken');
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'API Error');
  }

  return response.json();
};

// Auth functions
export const adminLogin = (email, password) => 
  apiCall('/auth/admin-login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });

export const uploadPaper = (formData) =>
  fetch(`${API_BASE_URL}/papers/upload`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('authToken')}`
    },
    body: formData
  });

export const getPapers = (filters = {}) => {
  const params = new URLSearchParams(filters);
  return apiCall(`/papers/list?${params}`);
};
```

---

## ⚙️ Environment Configuration

### Development Environment

Create `.env.development`:

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENVIRONMENT=development
```

### Production Environment

Create `.env.production`:

```env
REACT_APP_API_URL=https://api.qpportal.com/api
REACT_APP_ENVIRONMENT=production
```

---

## 🚀 Deployment Steps

### **Phase 1: Backend Deployment (Railway.app)**

1. **Create Railway Account**
   - Go to https://railway.app
   - Sign up with GitHub

2. **Deploy Backend**
   ```bash
   # In your backend folder
   # 1. Initialize Git
   git init
   git add .
   git commit -m "Initial commit"

   # 2. Create GitHub repo and push
   git remote add origin https://github.com/your-username/qp-portal-backend.git
   git branch -M main
   git push -u origin main

   # 3. In Railway dashboard
   # - New Project → Deploy from GitHub
   # - Select your repo
   # - Add variables from .env
   # - Deploy
   ```

3. **Get Backend URL**
   - Railway will give you: `https://your-backend.railway.app`
   - Update frontend `.env.production` with this URL

### **Phase 2: Frontend Deployment (Vercel)**

1. **Create Vercel Account**
   - Go to https://vercel.com
   - Sign up with GitHub

2. **Deploy Frontend**
   ```bash
   # In your frontend folder
   git push origin main

   # Vercel will auto-deploy on push
   # Or:
   npm i -g vercel
   vercel --prod
   ```

3. **Configure Environment**
   - Vercel dashboard → Settings → Environment Variables
   - Add `REACT_APP_API_URL=https://your-backend.railway.app/api`

### **Phase 3: Domain Setup**

1. **Buy Domain**
   - Namecheap, GoDaddy, or Cloudflare

2. **Connect to Vercel**
   - Vercel dashboard → Domains
   - Add your domain
   - Update DNS records at your registrar

3. **Enable SSL/HTTPS**
   - Automatic with Vercel & Cloudflare

### **Phase 4: Database Security**

1. **Restrict Supabase Access**
   ```sql
   -- Only allow admin uploads
   ALTER TABLE question_papers ENABLE ROW LEVEL SECURITY;
   
   CREATE POLICY "Admins can upload" ON question_papers
   FOR INSERT WITH CHECK (
     EXISTS (
       SELECT 1 FROM users 
       WHERE id = auth.uid() AND role = 'admin'
     )
   );
   ```

2. **Backup Database**
   - Supabase → Database → Backups
   - Enable daily backups

---

## 📊 Post-Deployment Monitoring

### 1. **Error Tracking (Sentry)**

```bash
npm install @sentry/react @sentry/tracing
```

In React main component:

```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: process.env.REACT_APP_SENTRY_DSN,
  environment: process.env.REACT_APP_ENVIRONMENT,
  tracesSampleRate: 1.0,
});
```

### 2. **Analytics (Posthog)**

```bash
npm install posthog-js
```

In React:

```javascript
import posthog from 'posthog-js'

posthog.init(process.env.REACT_APP_POSTHOG_KEY, {
  api_host: "https://app.posthog.com"
})
```

### 3. **Monitoring Checklist**

- [ ] Check error logs daily (Sentry)
- [ ] Monitor API response times (Railway)
- [ ] Check database size (Supabase)
- [ ] Review storage usage
- [ ] Check user analytics (Posthog)
- [ ] Verify backups are working
- [ ] Monitor download statistics

---

## 📋 Complete Deployment Checklist

### Pre-Deployment
- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Database schema created
- [ ] Storage bucket configured
- [ ] SSL certificate ready
- [ ] Domain purchased
- [ ] Backups enabled

### Deployment
- [ ] Backend deployed to Railway
- [ ] Frontend deployed to Vercel
- [ ] Domain connected
- [ ] Environment variables set
- [ ] Monitoring tools installed
- [ ] Security policies enabled

### Post-Deployment
- [ ] Health check API working
- [ ] Admin can login
- [ ] Can upload papers
- [ ] Can download papers
- [ ] Emails working (if configured)
- [ ] Analytics tracking
- [ ] Backups verified

---

## 💰 Cost Estimation

| Service | Free Tier | Monthly Cost |
|---------|-----------|--------------|
| Supabase (DB + Storage) | 2GB storage | $5-25 |
| Railway (Backend) | $5 credits | $5-20 |
| Vercel (Frontend) | Yes | Free-$20 |
| Cloudflare (CDN) | Yes | Free-$20 |
| Email Service | — | $5-15 |
| **Total Monthly** | — | **~$20-80** |

---

## 🔒 Security Checklist

- [ ] HTTPS enabled on all endpoints
- [ ] JWT tokens signed with strong secret
- [ ] Passwords hashed with bcrypt
- [ ] Rate limiting on API endpoints
- [ ] CORS properly configured
- [ ] SQL injection prevention (using parameterized queries)
- [ ] File upload validation
- [ ] Admin password > 12 characters
- [ ] Sensitive data in environment variables only
- [ ] Regular backups enabled
- [ ] Audit logs maintained
- [ ] API key rotation schedule

---

## 🎯 Next Steps After Deployment

1. **Monitor for 1 week** - Check all systems working
2. **User feedback** - Collect from 50+ students
3. **Performance optimization** - Add caching if needed
4. **Feature updates** - Based on user feedback
5. **Scale horizontally** - Add other departments
6. **AI features** - Implement in v2 (PDF summarization, Q&A)

---

## 📞 Support & Troubleshooting

### Common Issues

**"Can't upload files"**
- Check Supabase bucket exists and is public
- Verify CORS settings
- Check file size limit

**"API returning 500 errors"**
- Check Railway logs
- Verify database connection string
- Check JWT secret is set

**"Slow loading"**
- Enable CDN caching
- Compress PDFs before upload
- Add database indexes

For more help, see:
- Supabase docs: https://supabase.com/docs
- Railway docs: https://docs.railway.app
- Vercel docs: https://vercel.com/docs
