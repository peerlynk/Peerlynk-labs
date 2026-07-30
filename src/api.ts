// ============================================================
// PEERLYNK LABS — CENTRALIZED BACKEND API CONFIGURATION
// ============================================================

// 1. ACTIVE LOCAL BACKEND SERVER (Port 5000)
// export const BASE_API_URL = "http://localhost:5000/api";

// 2. LIVE RENDER PRODUCTION BACKEND SERVER (Uncomment when deploying to production)
export const BASE_API_URL = "https://career-peerlynk-backend.onrender.com/api";

// Specific API Endpoints
export const PROJECT_INQUIRY_API_URL = `${BASE_API_URL}/project-inquiry`;

/**
 * Submit project inquiry to peerlynk backend
 */
export async function submitProjectInquiry(payload: {
  fullName: string;
  email: string;
  phone: string;
  companyName?: string;
  serviceNeeded: string;
  projectType: string;
  budgetRange: string;
  description: string;
  source?: string;
}) {
  const response = await fetch(PROJECT_INQUIRY_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...payload,
      source: payload.source || "peerlynk-labs",
    }),
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  return await response.json();
}
