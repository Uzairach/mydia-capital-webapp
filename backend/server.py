from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

from fastapi import FastAPI, APIRouter, HTTPException, Request, Response, Depends
from fastapi.responses import JSONResponse
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from bson import ObjectId
import os
import logging
import asyncio
import secrets
import bcrypt
import jwt
import httpx
import csv
import io
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone, timedelta
# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'mydia')]

# JWT Configuration
JWT_SECRET = os.environ.get('JWT_SECRET', secrets.token_hex(32))
JWT_ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24  # 24 hours
REFRESH_TOKEN_EXPIRE_DAYS = 7

# Admin credentials
ADMIN_EMAIL = os.environ.get('ADMIN_EMAIL', 'admin@mydiacapital.com')
ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'Admin123!')

# ==================== MODULAR EMAIL CONFIGURATION ====================
# Email notifications are OPTIONAL and can be enabled later
# Currently disabled - all leads are saved to database and visible in admin panel
# To enable: Set EMAIL_ENABLED=true and configure one of the providers below
EMAIL_ENABLED = os.environ.get('EMAIL_ENABLED', 'false').lower() == 'true'
EMAIL_PROVIDER = os.environ.get('EMAIL_PROVIDER', 'none')  # Options: 'resend', 'sendgrid', 'smtp', 'none'
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'noreply@mydiacapital.com')
NOTIFICATION_EMAIL = os.environ.get('NOTIFICATION_EMAIL', 'info@mydiacapital.com')

# Provider-specific settings (configure when ready)
RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '')
SENDGRID_API_KEY = os.environ.get('SENDGRID_API_KEY', '')
SMTP_HOST = os.environ.get('SMTP_HOST', '')
SMTP_PORT = int(os.environ.get('SMTP_PORT', '587'))
SMTP_USER = os.environ.get('SMTP_USER', '')
SMTP_PASSWORD = os.environ.get('SMTP_PASSWORD', '')

# Create the main app
app = FastAPI(title="Mydia Capital API")

# Create routers
api_router = APIRouter(prefix="/api")
auth_router = APIRouter(prefix="/api/auth")
admin_router = APIRouter(prefix="/api/admin")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# ==================== PASSWORD HELPERS ====================
def hash_password(password: str) -> str:
    salt = bcrypt.gensalt()
    hashed = bcrypt.hashpw(password.encode("utf-8"), salt)
    return hashed.decode("utf-8")

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return bcrypt.checkpw(plain_password.encode("utf-8"), hashed_password.encode("utf-8"))


# ==================== JWT HELPERS ====================
def create_access_token(user_id: str, email: str, role: str) -> str:
    payload = {
        "sub": user_id,
        "email": email,
        "role": role,
        "exp": datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES),
        "type": "access"
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)

def create_refresh_token(user_id: str) -> str:
    payload = {
        "sub": user_id,
        "exp": datetime.now(timezone.utc) + timedelta(days=REFRESH_TOKEN_EXPIRE_DAYS),
        "type": "refresh"
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


# ==================== AUTH DEPENDENCY ====================
async def get_current_user(request: Request) -> dict:
    token = request.cookies.get("access_token")
    if not token:
        auth_header = request.headers.get("Authorization", "")
        if auth_header.startswith("Bearer "):
            token = auth_header[7:]
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Invalid token type")
        user = await db.users.find_one({"id": payload["sub"]}, {"_id": 0})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        user.pop("password_hash", None)
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")


async def require_admin(request: Request) -> dict:
    user = await get_current_user(request)
    if user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    return user


# ==================== PYDANTIC MODELS ====================
class UserCreate(BaseModel):
    email: EmailStr
    password: str
    name: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: str
    email: str
    name: str
    role: str
    created_at: datetime

class ContactFormCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    subject: str
    message: str
    service_interest: Optional[str] = None

class ContactForm(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: Optional[str] = None
    subject: str
    message: str
    service_interest: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = "new"
    notes: str = ""

class LeadStatusUpdate(BaseModel):
    status: str

class LeadNotesUpdate(BaseModel):
    notes: str

class BusinessSettings(BaseModel):
    company_name: str = "Mydia Capital"
    phone: str = "(000) 000-0000"
    email: str = "info@mydiacapital.com"
    address: str = "Houston, Texas, USA"
    office_hours: str = "Monday – Friday, 9:00 AM – 5:00 PM CST"
    footer_text: str = "Institutional-grade financial advisory and capital solutions."
    legal_disclaimer: str = "Mydia Capital is not a law firm and does not provide legal advice. Legal matters should be handled by licensed legal professionals."
    linkedin_url: str = ""
    twitter_url: str = ""
    facebook_url: str = ""

class SiteContent(BaseModel):
    hero_heading: str = "Structured Capital. Informed Decisions. Long-Term Clarity."
    hero_subheading: str = "Comprehensive wealth management and strategic capital solutions for high net-worth individuals and growing enterprises."
    hero_cta_text: str = "Request Consultation"
    about_summary: str = "Mydia Capital provides institutional-grade financial advisory with the personalized attention that complex financial decisions require."
    loan_services_summary: str = "Mydia Capital provides advisory guidance across a comprehensive range of financing solutions, structured to align with your specific objectives and financial circumstances."
    foreign_investor_summary: str = "Strategic guidance for international investors navigating cross-border opportunities in the United States and Pakistan markets."
    contact_intro: str = "We're prepared to discuss your financial objectives and explore how our advisory services can support your goals."
    footer_tagline: str = "Institutional-grade financial advisory and capital solutions."
    disclaimer_text: str = "Mydia Capital is not a law firm and does not provide legal advice. Legal matters should be handled by licensed legal professionals."

class PasswordChange(BaseModel):
    current_password: str
    new_password: str


# ==================== STARTUP EVENTS ====================
@app.on_event("startup")
async def startup_event():
    # Create indexes
    await db.users.create_index("email", unique=True)
    await db.users.create_index("id", unique=True)
    await db.contacts.create_index("id", unique=True)
    await db.login_attempts.create_index("identifier")
    
    # Seed admin user
    await seed_admin()
    
    # Initialize settings and content
    await initialize_settings()
    
    logger.info("Startup complete - indexes created and admin seeded")


async def seed_admin():
    existing = await db.users.find_one({"email": ADMIN_EMAIL.lower()}, {"_id": 0})
    if existing is None:
        user_id = f"user_{uuid.uuid4().hex[:12]}"
        hashed = hash_password(ADMIN_PASSWORD)
        await db.users.insert_one({
            "id": user_id,
            "email": ADMIN_EMAIL.lower(),
            "password_hash": hashed,
            "name": "Admin",
            "role": "admin",
            "created_at": datetime.now(timezone.utc).isoformat()
        })
        logger.info(f"Admin user created: {ADMIN_EMAIL}")
    elif not verify_password(ADMIN_PASSWORD, existing.get("password_hash", "")):
        await db.users.update_one(
            {"email": ADMIN_EMAIL.lower()},
            {"$set": {"password_hash": hash_password(ADMIN_PASSWORD)}}
        )
        logger.info(f"Admin password updated: {ADMIN_EMAIL}")
    
    # Write test credentials
    creds_path = Path("/app/memory/test_credentials.md")
    creds_path.parent.mkdir(parents=True, exist_ok=True)
    creds_path.write_text(f"""# Test Credentials

## Admin Account
- Email: {ADMIN_EMAIL}
- Password: {ADMIN_PASSWORD}
- Role: admin

## Auth Endpoints
- POST /api/auth/login
- POST /api/auth/logout
- GET /api/auth/me
- POST /api/auth/session (Google OAuth)
- POST /api/auth/change-password
""")


async def initialize_settings():
    # Initialize business settings if not exists
    settings = await db.settings.find_one({"type": "business"}, {"_id": 0})
    if not settings:
        default_settings = BusinessSettings().model_dump()
        default_settings["type"] = "business"
        await db.settings.insert_one(default_settings)
        logger.info("Business settings initialized")
    
    # Initialize site content if not exists
    content = await db.settings.find_one({"type": "content"}, {"_id": 0})
    if not content:
        default_content = SiteContent().model_dump()
        default_content["type"] = "content"
        await db.settings.insert_one(default_content)
        logger.info("Site content initialized")


# ==================== AUTH ROUTES ====================
@auth_router.post("/login")
async def login(credentials: UserLogin, response: Response, request: Request):
    email = credentials.email.lower()
    ip = request.client.host if request.client else "unknown"
    identifier = f"{ip}:{email}"
    
    # Check brute force
    attempts = await db.login_attempts.find_one({"identifier": identifier}, {"_id": 0})
    if attempts and attempts.get("count", 0) >= 5:
        lockout_time = attempts.get("locked_until")
        if lockout_time:
            if isinstance(lockout_time, str):
                lockout_time = datetime.fromisoformat(lockout_time)
            if lockout_time.tzinfo is None:
                lockout_time = lockout_time.replace(tzinfo=timezone.utc)
            if lockout_time > datetime.now(timezone.utc):
                raise HTTPException(status_code=429, detail="Too many failed attempts. Try again later.")
    
    user = await db.users.find_one({"email": email}, {"_id": 0})
    if not user or not verify_password(credentials.password, user.get("password_hash", "")):
        # Increment failed attempts
        await db.login_attempts.update_one(
            {"identifier": identifier},
            {
                "$inc": {"count": 1},
                "$set": {"locked_until": (datetime.now(timezone.utc) + timedelta(minutes=15)).isoformat()}
            },
            upsert=True
        )
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    # Clear failed attempts on success
    await db.login_attempts.delete_one({"identifier": identifier})
    
    access_token = create_access_token(user["id"], user["email"], user["role"])
    refresh_token = create_refresh_token(user["id"])
    
    response.set_cookie(
        key="access_token",
        value=access_token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        path="/"
    )
    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=REFRESH_TOKEN_EXPIRE_DAYS * 24 * 60 * 60,
        path="/"
    )
    
    user.pop("password_hash", None)
    return {"user": user, "message": "Login successful"}


@auth_router.post("/logout")
async def logout(response: Response):
    response.delete_cookie("access_token", path="/")
    response.delete_cookie("refresh_token", path="/")
    return {"message": "Logged out successfully"}


@auth_router.get("/me")
async def get_me(user: dict = Depends(get_current_user)):
    return user


@auth_router.post("/session")
async def google_oauth_session(request: Request, response: Response):
    """Handle Emergent Google OAuth callback"""
    body = await request.json()
    session_id = body.get("session_id")
    
    if not session_id:
        raise HTTPException(status_code=400, detail="session_id required")
    
    # Exchange session_id for user data from Emergent Auth
    try:
        async with httpx.AsyncClient() as client:
            auth_response = await client.get(
                "https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data",
                headers={"X-Session-ID": session_id}
            )
            if auth_response.status_code != 200:
                raise HTTPException(status_code=401, detail="Invalid session")
            
            google_user = auth_response.json()
    except httpx.RequestError as e:
        logger.error(f"OAuth error: {e}")
        raise HTTPException(status_code=500, detail="Authentication service unavailable")
    
    email = google_user.get("email", "").lower()
    name = google_user.get("name", "")
    
    # Find or create user
    existing_user = await db.users.find_one({"email": email}, {"_id": 0})
    
    if existing_user:
        user = existing_user
    else:
        # Create new user with default role (not admin for security)
        user_id = f"user_{uuid.uuid4().hex[:12]}"
        user = {
            "id": user_id,
            "email": email,
            "name": name,
            "role": "user",
            "google_id": google_user.get("id"),
            "picture": google_user.get("picture"),
            "created_at": datetime.now(timezone.utc).isoformat()
        }
        await db.users.insert_one(user)
    
    # Store session
    session_token = google_user.get("session_token", secrets.token_urlsafe(32))
    await db.user_sessions.update_one(
        {"user_id": user["id"]},
        {
            "$set": {
                "session_token": session_token,
                "expires_at": (datetime.now(timezone.utc) + timedelta(days=7)).isoformat(),
                "created_at": datetime.now(timezone.utc).isoformat()
            }
        },
        upsert=True
    )
    
    # Create JWT tokens
    access_token = create_access_token(user["id"], user["email"], user.get("role", "user"))
    refresh_token = create_refresh_token(user["id"])
    
    response.set_cookie(
        key="access_token",
        value=access_token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        path="/"
    )
    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=REFRESH_TOKEN_EXPIRE_DAYS * 24 * 60 * 60,
        path="/"
    )
    
    user.pop("password_hash", None)
    return {"user": user, "message": "Login successful"}


@auth_router.post("/change-password")
async def change_password(data: PasswordChange, user: dict = Depends(get_current_user)):
    # Get user with password hash
    full_user = await db.users.find_one({"id": user["id"]}, {"_id": 0})
    if not full_user or not full_user.get("password_hash"):
        raise HTTPException(status_code=400, detail="Cannot change password for OAuth users")
    
    if not verify_password(data.current_password, full_user["password_hash"]):
        raise HTTPException(status_code=400, detail="Current password is incorrect")
    
    new_hash = hash_password(data.new_password)
    await db.users.update_one(
        {"id": user["id"]},
        {"$set": {"password_hash": new_hash}}
    )
    
    return {"message": "Password changed successfully"}


# ==================== ADMIN ROUTES ====================
@admin_router.get("/dashboard")
async def get_dashboard_stats(user: dict = Depends(require_admin)):
    total_leads = await db.contacts.count_documents({})
    new_leads = await db.contacts.count_documents({"status": "new"})
    contacted_leads = await db.contacts.count_documents({"status": "contacted"})
    closed_leads = await db.contacts.count_documents({"status": "closed"})
    
    # Recent leads (last 5)
    recent_leads = await db.contacts.find({}, {"_id": 0}).sort("created_at", -1).limit(5).to_list(5)
    for lead in recent_leads:
        if isinstance(lead.get('created_at'), str):
            lead['created_at'] = datetime.fromisoformat(lead['created_at'])
    
    return {
        "total_leads": total_leads,
        "new_leads": new_leads,
        "contacted_leads": contacted_leads,
        "closed_leads": closed_leads,
        "recent_leads": recent_leads
    }


@admin_router.get("/leads")
async def get_leads(
    status: Optional[str] = None,
    search: Optional[str] = None,
    user: dict = Depends(require_admin)
):
    query = {}
    if status and status != "all":
        query["status"] = status
    if search:
        query["$or"] = [
            {"name": {"$regex": search, "$options": "i"}},
            {"email": {"$regex": search, "$options": "i"}},
            {"subject": {"$regex": search, "$options": "i"}}
        ]
    
    leads = await db.contacts.find(query, {"_id": 0}).sort("created_at", -1).to_list(1000)
    for lead in leads:
        if isinstance(lead.get('created_at'), str):
            lead['created_at'] = datetime.fromisoformat(lead['created_at'])
    
    return leads


@admin_router.get("/leads/{lead_id}")
async def get_lead(lead_id: str, user: dict = Depends(require_admin)):
    lead = await db.contacts.find_one({"id": lead_id}, {"_id": 0})
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    if isinstance(lead.get('created_at'), str):
        lead['created_at'] = datetime.fromisoformat(lead['created_at'])
    return lead


@admin_router.patch("/leads/{lead_id}/status")
async def update_lead_status(lead_id: str, data: LeadStatusUpdate, user: dict = Depends(require_admin)):
    if data.status not in ["new", "contacted", "closed"]:
        raise HTTPException(status_code=400, detail="Invalid status")
    
    result = await db.contacts.update_one(
        {"id": lead_id},
        {"$set": {"status": data.status}}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Lead not found")
    
    return {"message": "Status updated"}


@admin_router.patch("/leads/{lead_id}/notes")
async def update_lead_notes(lead_id: str, data: LeadNotesUpdate, user: dict = Depends(require_admin)):
    result = await db.contacts.update_one(
        {"id": lead_id},
        {"$set": {"notes": data.notes}}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Lead not found")
    
    return {"message": "Notes updated"}


@admin_router.delete("/leads/{lead_id}")
async def delete_lead(lead_id: str, user: dict = Depends(require_admin)):
    result = await db.contacts.delete_one({"id": lead_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Lead not found")
    return {"message": "Lead deleted"}


@admin_router.get("/leads/export/csv")
async def export_leads_csv(user: dict = Depends(require_admin)):
    leads = await db.contacts.find({}, {"_id": 0}).sort("created_at", -1).to_list(10000)
    
    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(["ID", "Name", "Email", "Phone", "Subject", "Service Interest", "Message", "Status", "Notes", "Created At"])
    
    for lead in leads:
        created_at = lead.get('created_at', '')
        if isinstance(created_at, datetime):
            created_at = created_at.isoformat()
        writer.writerow([
            lead.get("id", ""),
            lead.get("name", ""),
            lead.get("email", ""),
            lead.get("phone", ""),
            lead.get("subject", ""),
            lead.get("service_interest", ""),
            lead.get("message", ""),
            lead.get("status", ""),
            lead.get("notes", ""),
            created_at
        ])
    
    csv_content = output.getvalue()
    return Response(
        content=csv_content,
        media_type="text/csv",
        headers={"Content-Disposition": f"attachment; filename=leads_export_{datetime.now().strftime('%Y%m%d')}.csv"}
    )


@admin_router.get("/settings")
async def get_settings(user: dict = Depends(require_admin)):
    settings = await db.settings.find_one({"type": "business"}, {"_id": 0})
    if not settings:
        settings = BusinessSettings().model_dump()
    return settings


@admin_router.put("/settings")
async def update_settings(settings: BusinessSettings, user: dict = Depends(require_admin)):
    data = settings.model_dump()
    data["type"] = "business"
    await db.settings.update_one(
        {"type": "business"},
        {"$set": data},
        upsert=True
    )
    return {"message": "Settings updated"}


@admin_router.get("/content")
async def get_content(user: dict = Depends(require_admin)):
    content = await db.settings.find_one({"type": "content"}, {"_id": 0})
    if not content:
        content = SiteContent().model_dump()
    return content


@admin_router.put("/content")
async def update_content(content: SiteContent, user: dict = Depends(require_admin)):
    data = content.model_dump()
    data["type"] = "content"
    await db.settings.update_one(
        {"type": "content"},
        {"$set": data},
        upsert=True
    )
    return {"message": "Content updated"}


# ==================== PUBLIC ROUTES ====================
@api_router.get("/")
async def root():
    return {"message": "Mydia Capital API", "version": "2.0"}


@api_router.get("/settings/public")
async def get_public_settings():
    """Get public business settings for frontend"""
    settings = await db.settings.find_one({"type": "business"}, {"_id": 0})
    if not settings:
        settings = BusinessSettings().model_dump()
    settings.pop("type", None)
    return settings


@api_router.get("/content/public")
async def get_public_content():
    """Get public site content for frontend"""
    content = await db.settings.find_one({"type": "content"}, {"_id": 0})
    if not content:
        content = SiteContent().model_dump()
    content.pop("type", None)
    return content


@api_router.post("/contact", response_model=ContactForm)
async def submit_contact_form(input: ContactFormCreate):
    """Submit a contact form - saves to database and optionally sends email notification"""
    try:
        contact_dict = input.model_dump()
        contact_obj = ContactForm(**contact_dict)
        
        doc = contact_obj.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        
        # Always save to database - this is the primary storage
        await db.contacts.insert_one(doc)
        logger.info(f"Contact form submitted and saved: {contact_obj.id}")
        
        # Optionally send email notification (non-blocking, won't affect form submission)
        if EMAIL_ENABLED:
            asyncio.create_task(send_contact_notification(contact_obj))
        else:
            logger.info(f"Email notifications disabled - lead {contact_obj.id} saved to database only")
        
        return contact_obj
    except Exception as e:
        logger.error(f"Failed to submit contact form: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to submit contact form")


# ==================== MODULAR EMAIL SERVICE ====================
async def send_contact_notification(contact: ContactForm):
    """
    Modular email notification system - supports multiple providers
    Configure via environment variables:
    - EMAIL_ENABLED=true
    - EMAIL_PROVIDER=resend|sendgrid|smtp
    - Provider-specific credentials
    """
    if not EMAIL_ENABLED:
        return None
    
    try:
        html_content = generate_email_html(contact)
        subject = f"New Contact Inquiry: {contact.subject}"
        
        if EMAIL_PROVIDER == 'resend':
            return await send_via_resend(subject, html_content)
        elif EMAIL_PROVIDER == 'sendgrid':
            return await send_via_sendgrid(subject, html_content)
        elif EMAIL_PROVIDER == 'smtp':
            return await send_via_smtp(subject, html_content)
        else:
            logger.warning(f"Unknown email provider: {EMAIL_PROVIDER}")
            return None
            
    except Exception as e:
        logger.error(f"Failed to send email notification: {str(e)}")
        # Email failure should not affect the contact form submission
        return None


def generate_email_html(contact: ContactForm) -> str:
    """Generate professional HTML email template"""
    return f"""
    <html>
    <body style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 0; background-color: #f5f5f5;">
        <div style="background-color: #006341; color: white; padding: 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 28px; font-weight: 500;">Mydia Capital</h1>
            <p style="margin: 10px 0 0 0; font-size: 14px; opacity: 0.9;">New Contact Form Submission</p>
        </div>
        <div style="padding: 30px; background-color: white;">
            <h2 style="color: #006341; font-size: 20px; margin-top: 0; border-bottom: 2px solid #006341; padding-bottom: 10px;">Contact Details</h2>
            <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eee; width: 140px; color: #666;"><strong>Name:</strong></td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #333;">{contact.name}</td>
                </tr>
                <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #666;"><strong>Email:</strong></td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #333;"><a href="mailto:{contact.email}" style="color: #006341;">{contact.email}</a></td>
                </tr>
                <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #666;"><strong>Phone:</strong></td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #333;">{contact.phone or 'Not provided'}</td>
                </tr>
                <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #666;"><strong>Subject:</strong></td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #333;">{contact.subject}</td>
                </tr>
                <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #666;"><strong>Service Interest:</strong></td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #333;">{contact.service_interest or 'General Inquiry'}</td>
                </tr>
            </table>
            <h3 style="color: #006341; margin-top: 30px; font-size: 16px;">Message:</h3>
            <div style="background-color: #f9f9f9; padding: 20px; border-left: 3px solid #006341; margin-top: 10px;">
                {contact.message}
            </div>
            <p style="color: #999; font-size: 12px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
                Submitted on: {contact.created_at.strftime('%B %d, %Y at %I:%M %p UTC')}<br>
                Lead ID: {contact.id}
            </p>
        </div>
        <div style="background-color: #333; color: #999; padding: 20px; text-align: center; font-size: 12px;">
            <p style="margin: 0;">This is an automated notification from Mydia Capital</p>
            <p style="margin: 5px 0 0 0;">View all leads in the <a href="#" style="color: #006341;">Admin Dashboard</a></p>
        </div>
    </body>
    </html>
    """


async def send_via_resend(subject: str, html_content: str):
    """Send email via Resend API"""
    try:
        import resend
        resend.api_key = RESEND_API_KEY
        params = {
            "from": SENDER_EMAIL,
            "to": [NOTIFICATION_EMAIL],
            "subject": subject,
            "html": html_content
        }
        result = await asyncio.to_thread(resend.Emails.send, params)
        logger.info(f"Email sent via Resend")
        return result
    except Exception as e:
        logger.error(f"Resend error: {str(e)}")
        return None


async def send_via_sendgrid(subject: str, html_content: str):
    """Send email via SendGrid API - implement when needed"""
    logger.warning("SendGrid integration not yet implemented")
    return None


async def send_via_smtp(subject: str, html_content: str):
    """Send email via SMTP - implement when needed"""
    logger.warning("SMTP integration not yet implemented")
    return None


# ==================== INCLUDE ROUTERS ====================
app.include_router(api_router)
app.include_router(auth_router)
app.include_router(admin_router)


# ==================== CORS MIDDLEWARE ====================
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
