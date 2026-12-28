/**
 * Frontend-only API facade.
 * When integrating Node.js / Express.js + MongoDB later, replace the mock
 * implementations below with `fetch('/api/...')` calls without changing UI components.
 */

const delay = (ms = 450) => new Promise((resolve) => setTimeout(resolve, ms));

export async function submitEnquiry(payload) {
  // Future integration:
  // const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/enquiries`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(payload),
  // });
  // if (!response.ok) throw new Error('Unable to submit enquiry');
  // return response.json();

  await delay(650);

  if (!payload || !payload.email || !payload.fullName) {
    throw new Error('Please complete all required fields before submitting.');
  }

  return {
    success: true,
    referenceId: `VN-${Math.floor(100000 + Math.random() * 900000)}`,
    message:
      'Demo submission received. Connect this handler to your Node.js/Express endpoint to deliver live enquiries.',
    receivedAt: new Date().toISOString(),
  };
}
