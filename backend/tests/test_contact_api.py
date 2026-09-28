"""Integration tests for TruScale contact + analytics endpoints via public URL."""
import os
import time
import uuid
from pathlib import Path

import pytest
import requests
from dotenv import load_dotenv
from pymongo import MongoClient

load_dotenv(Path(__file__).resolve().parents[2] / "frontend" / ".env")
load_dotenv(Path(__file__).resolve().parents[1] / ".env")

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL").rstrip("/")
MONGO_URL = os.environ.get("MONGO_URL")
DB_NAME = os.environ.get("DB_NAME")


@pytest.fixture(scope="module")
def unique_email():
    return f"qa.truscale.{int(time.time())}.{uuid.uuid4().hex[:6]}@example.com"


def test_root_api_reachable():
    r = requests.get(f"{BASE_URL}/api/", timeout=15)
    assert r.status_code == 200
    assert r.json().get("message") == "Hello World"


def test_contact_submit_success_and_persists(unique_email):
    payload = {
        "name": "QA Test Lead",
        "email": unique_email,
        "company": "TruScale QA",
        "message": f"Automated integration test {unique_email}",
    }
    r = requests.post(f"{BASE_URL}/api/contact/submit", json=payload, timeout=15)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["success"] is True
    assert "lead_id" in data and len(data["lead_id"]) > 0

    # Verify persistence directly in MongoDB; lead reads stay private until admin auth exists.
    client = MongoClient(MONGO_URL)
    stored_lead = client[DB_NAME].contact_leads.find_one({"email": unique_email})
    assert stored_lead is not None, "Submitted lead not found in MongoDB"
    assert stored_lead["name"] == "QA Test Lead"


def test_contact_submit_rejects_invalid_email():
    r = requests.post(
        f"{BASE_URL}/api/contact/submit",
        json={"name": "Bad", "email": "not-an-email", "message": "bad"},
        timeout=15,
    )
    assert r.status_code == 422


def test_contact_submit_missing_required_fields():
    r = requests.post(f"{BASE_URL}/api/contact/submit", json={"email": "x@y.com"}, timeout=15)
    assert r.status_code == 422


def test_analytics_page_view():
    r = requests.post(
        f"{BASE_URL}/api/contact/analytics",
        json={"event_type": "page_view", "page": "/", "data": {"referrer": "qa"}, "session_id": "qa-session"},
        timeout=15,
    )
    assert r.status_code == 200
    assert r.json()["success"] is True


def test_analytics_scroll_depth():
    r = requests.post(
        f"{BASE_URL}/api/contact/analytics",
        json={"event_type": "scroll_depth", "page": "/", "data": {"depth": 75}, "session_id": "qa-session"},
        timeout=15,
    )
    assert r.status_code == 200


def test_analytics_form_submit_success():
    r = requests.post(
        f"{BASE_URL}/api/contact/analytics",
        json={"event_type": "form_submit_success", "page": "/", "data": {}, "session_id": "qa-session"},
        timeout=15,
    )
    assert r.status_code == 200


def test_analytics_missing_required_returns_422():
    r = requests.post(f"{BASE_URL}/api/contact/analytics", json={"page": "/"}, timeout=15)
    assert r.status_code == 422
