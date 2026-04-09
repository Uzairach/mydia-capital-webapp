# Mydia Capital - Institutional Financial Advisory Website

A professional, enterprise-grade financial advisory website built with React and FastAPI.

## Features

### Public Website
- **9 Professional Pages**: Home, Capabilities, Loan Solutions, Investment Tools, Foreign Investor Advisory, About, Contact, Privacy Policy, Terms of Service
- **Institutional Design**: Fidelity-style green (#006341) and white theme
- **Responsive**: Fully mobile-optimized
- **SEO Optimized**: Meta tags, Open Graph, proper heading hierarchy
- **3 Financial Calculators**: Loan Calculator, Affordability Calculator, Savings Planning Tool

### Admin Panel
- **Secure Authentication**: JWT + Google OAuth
- **Lead Management**: View, search, filter, status updates, notes, CSV export
- **Business Settings**: Company info, contact details, social links
- **Content Editor**: Editable hero text, page summaries, footer, disclaimer
- **Dashboard**: Lead statistics and recent inquiries

## Tech Stack

- **Frontend**: React 19, Tailwind CSS, Shadcn/UI, React Router
- **Backend**: FastAPI, MongoDB, PyJWT, bcrypt
- **Authentication**: JWT + Emergent Google OAuth
- **Email**: Modular system (Resend/SendGrid/SMTP ready)

## Quick Start

### Prerequisites
- Node.js 18+
- Python 3.9+
- MongoDB

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd mydia-capital

# Backend setup
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env  # Edit with your settings

# Frontend setup
cd ../frontend
yarn install

# Start development
# Terminal 1 - Backend
cd backend && uvicorn server:app --reload --port 8001

# Terminal 2 - Frontend
cd frontend && yarn start
```

### Environment Variables

**Backend (.env)**:
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=mydiacapital
JWT_SECRET=your_secret_key_here
ADMIN_EMAIL=admin@mydiacapital.com
ADMIN_PASSWORD=YourSecurePassword

# Email (optional - disabled by default)
EMAIL_ENABLED=false
EMAIL_PROVIDER=none
```

**Frontend (.env)**:
```env
REACT_APP_BACKEND_URL=http://localhost:8001
REACT_APP_GA_MEASUREMENT_ID=  # Optional: Google Analytics
```

## Deployment

### Option 1: Shared Hosting (Static Frontend)

```bash
# Build frontend
cd frontend
yarn build

# Deploy 'build' folder to your hosting
# Backend needs separate hosting (Render, Railway, etc.)
```

### Option 2: VPS (Full Stack)

```bash
# Use Docker or PM2
# Configure Nginx as reverse proxy
# Point domain to server IP
```

### Option 3: Emergent Platform
- Push to GitHub
- Connect repository in Emergent
- Automatic deployment and scaling

## Custom Domain Setup

1. **DNS Configuration**:
   - A Record: Point to your server IP
   - Or CNAME: Point to your hosting provider

2. **SSL**: Auto-provisioned via Let's Encrypt or your hosting provider

3. **Update Environment**:
   - Update `REACT_APP_BACKEND_URL` to your domain
   - Update CORS settings in backend

## Admin Access

- **URL**: `/admin/login`
- **Default Credentials**: Set in backend `.env`

## Project Structure

```
├── backend/
│   ├── server.py          # FastAPI application
│   ├── requirements.txt   # Python dependencies
│   └── .env              # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── context/      # React context
│   │   └── App.js        # Main app
│   ├── public/           # Static assets
│   └── package.json      # Node dependencies
└── README.md
```

## Email Configuration (When Ready)

```env
# Resend
EMAIL_ENABLED=true
EMAIL_PROVIDER=resend
RESEND_API_KEY=re_xxx

# SendGrid
EMAIL_ENABLED=true
EMAIL_PROVIDER=sendgrid
SENDGRID_API_KEY=SG.xxx

# SMTP
EMAIL_ENABLED=true
EMAIL_PROVIDER=smtp
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your@email.com
SMTP_PASSWORD=your_app_password
```

## Analytics Setup (Optional)

Add to frontend `.env`:
```env
REACT_APP_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

## License

Proprietary - All rights reserved.

## Support

For questions or issues, contact the development team.
