from pydantic import BaseModel, ConfigDict, EmailStr, Field
from datetime import datetime, timezone
from typing import Optional


class ContactLead(BaseModel):
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "name": "John Doe",
                "email": "john@company.com",
                "company": "Tech Startup",
                "message": "Looking to scale our growth"
            }
        }
    )

    name: str
    email: EmailStr
    company: Optional[str] = None
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    source: str = "website"


class AnalyticsEvent(BaseModel):
    event_type: str
    page: str
    data: dict = Field(default_factory=dict)
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    session_id: Optional[str] = None
