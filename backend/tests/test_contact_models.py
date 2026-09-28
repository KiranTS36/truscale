from datetime import timezone
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

import pytest
from pydantic import ValidationError

from models.contact import AnalyticsEvent, ContactLead


def test_contact_lead_accepts_valid_submission():
    lead = ContactLead(
        name="Test Lead",
        email="lead@example.com",
        company="Example Co",
        message="We need help scaling growth."
    )

    assert lead.name == "Test Lead"
    assert lead.email == "lead@example.com"
    assert lead.source == "website"
    assert lead.created_at.tzinfo == timezone.utc


def test_contact_lead_rejects_invalid_email():
    with pytest.raises(ValidationError):
        ContactLead(
            name="Bad Email",
            email="not-an-email",
            message="This should fail validation."
        )


def test_analytics_event_defaults_to_utc_timestamp():
    event = AnalyticsEvent(
        event_type="scroll_depth",
        page="/",
        data={"depth": 50},
        session_id="pytest-session"
    )

    assert event.event_type == "scroll_depth"
    assert event.timestamp.tzinfo == timezone.utc
