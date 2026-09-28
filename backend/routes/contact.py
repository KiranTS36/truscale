from fastapi import APIRouter, HTTPException
from models.contact import ContactLead, AnalyticsEvent
from datetime import datetime
import os
from motor.motor_asyncio import AsyncIOMotorClient

router = APIRouter(prefix="/api/contact", tags=["contact"])

# MongoDB connection
mongo_url = os.environ.get('MONGO_URL')
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'truscale')]

@router.post("/submit")
async def submit_contact_form(lead: ContactLead):
    """
    Submit contact form and save lead to database
    """
    try:
        # Add timestamp
        lead.created_at = datetime.utcnow()
        
        # Insert into MongoDB
        result = await db.contact_leads.insert_one(lead.dict())
        
        # TODO: Send email notification to team
        # TODO: Send auto-reply to lead
        
        return {
            "success": True,
            "message": "Thank you! We'll get back to you within 24 hours.",
            "lead_id": str(result.inserted_id)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to submit form: {str(e)}")

@router.get("/leads")
async def get_all_leads(skip: int = 0, limit: int = 50):
    """
    Get all contact leads (for admin use)
    """
    try:
        leads = await db.contact_leads.find().skip(skip).limit(limit).sort("created_at", -1).to_list(limit)
        
        # Convert ObjectId to string
        for lead in leads:
            lead['_id'] = str(lead['_id'])
            
        return {
            "success": True,
            "count": len(leads),
            "leads": leads
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch leads: {str(e)}")

@router.post("/analytics")
async def track_analytics_event(event: AnalyticsEvent):
    """
    Track analytics events (page views, form submissions, scroll depth, etc.)
    """
    try:
        event.timestamp = datetime.utcnow()
        
        # Insert into MongoDB
        await db.analytics_events.insert_one(event.dict())
        
        return {
            "success": True,
            "message": "Event tracked"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to track event: {str(e)}")