import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const getSessionId = () => {
  if (typeof window === 'undefined') return undefined;

  let sessionId = window.sessionStorage.getItem('truscale_session_id');
  if (!sessionId) {
    sessionId = window.crypto?.randomUUID?.() || `ts_${Date.now()}_${Math.random().toString(16).slice(2)}`;
    window.sessionStorage.setItem('truscale_session_id', sessionId);
  }
  return sessionId;
};

export const trackEvent = async (eventType, data = {}) => {
  if (typeof window === 'undefined') return;

  window.dataLayer = window.dataLayer || [];
  const payload = {
    event: eventType,
    page: window.location.pathname,
    ...data
  };
  window.dataLayer.push(payload);

  if (window.posthog?.capture) {
    window.posthog.capture(eventType, payload);
  }

  try {
    await axios.post(`${BACKEND_URL}/api/contact/analytics`, {
      event_type: eventType,
      page: window.location.pathname,
      data,
      session_id: getSessionId()
    });
  } catch (error) {
    console.warn('Analytics event failed:', error);
  }
};
