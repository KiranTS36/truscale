from fastapi import APIRouter, HTTPException
from models.contact import ContactLead, AnalyticsEvent
import os
from motor.motor_asyncio import AsyncIOMotorClient

router = APIRouter(prefix="/api/contact", tags=["contact"])

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]


@router.post("/submit")
async def submit_contact_form(lead: ContactLead):
    """Submit contact form and save lead to MongoDB."""
    try:
        result = await db.contact_leads.insert_one(lead.model_dump())

        return {
            "success": True,
            "message": "Thank you! We'll get back to you within 24 hours.",
            "lead_id": str(result.inserted_id)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to submit form: {str(e)}")


@router.get("/leads")
async def get_all_leads(skip: int = 0, limit: int = 50):
    """Get all contact leads for admin use."""
    try:
        leads = await db.contact_leads.find({}, {"_id": 0}).skip(skip).limit(limit).sort("created_at", -1).to_list(limit)

        return {
            "success": True,
            "count": len(leads),
            "leads": leads
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch leads: {str(e)}")


@router.post("/analytics")
async def track_analytics_event(event: AnalyticsEvent):
    """Track page views, form submissions, scroll depth, and other marketing events."""
    try:
        await db.analytics_events.insert_one(event.model_dump())

        return {
            "success": True,
            "message": "Event tracked"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to track event: {str(e)}")
