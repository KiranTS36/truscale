from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional

class ContactLead(BaseModel):
    name: str
    email: EmailStr
    company: Optional[str] = None
    message: str
    created_at: datetime = None
    source: str = "website"
    
    class Config:
        json_schema_extra = {
            "example": {
                "name": "John Doe",
                "email": "john@company.com",
                "company": "Tech Startup",
                "message": "Looking to scale our growth"
            }
        }

class AnalyticsEvent(BaseModel):
    event_type: str  # page_view, form_submit, scroll_depth, etc.
    page: str
    data: dict = {}
    timestamp: datetime = None
    session_id: Optional[str] = None