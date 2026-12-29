/**
 * Frontend-only API facade.
 * No live backend/database exists in this repository yet.
 * When connecting a Node.js / Express.js + MongoDB backend, replace the mocked
 * Promise handlers below with real `fetch(import.meta.env.VITE_API_BASE_URL + ...)` calls.
 */

const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

export async function submitEnquiry(payload) {
  if (API_BASE) {
    const response = await fetch(`${API_BASE}/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      throw new Error('Unable to submit enquiry. Please try again.');
    }
    return response.json();
  }

  await delay(600);

  if (!payload || !payload.email || !payload.fullName) {
    throw new Error('Please complete all required fields before submitting.');
  }

  return {
    success: true,
    mode: 'demo',
    referenceId: `VN-ENQ-${Math.floor(100000 + Math.random() * 900000)}`,
    message:
      'Demo mode: Enquiry validated on the frontend. Set VITE_API_BASE_URL to connect your Node.js/Express backend for live email & CRM delivery.',
    receivedAt: new Date().toISOString(),
  };
}

export async function submitBookingRequest(payload) {
  if (API_BASE) {
    const response = await fetch(`${API_BASE}/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      throw new Error('Unable to send booking request. Please try again.');
    }
    return response.json();
  }

  await delay(650);

  if (!payload || !payload.email || !payload.name || !payload.preferredDate) {
    throw new Error('Please select a date, time preference, and complete required details.');
  }

  return {
    success: true,
    mode: 'demo',
    referenceId: `VN-CALL-${Math.floor(100000 + Math.random() * 900000)}`,
    message:
      'Demo mode: Booking request validated locally. Connect VITE_CALENDLY_URL (or your Express/Google Calendar API) for real-time calendar availability and automated invites.',
    receivedAt: new Date().toISOString(),
  };
}
