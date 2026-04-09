import type { ConsultationPayload } from "@/lib/validation";

type SubmissionChannel = "hubspot-form" | "webhook" | "development-stub";

export type SubmissionResult = {
  ok: boolean;
  channel: SubmissionChannel;
};

function formatHubSpotFields(payload: ConsultationPayload) {
  return [
    { name: "firstname", value: payload.fullName.split(" ")[0] ?? payload.fullName },
    { name: "lastname", value: payload.fullName.split(" ").slice(1).join(" ") || "Not provided" },
    { name: "email", value: payload.email },
    { name: "phone", value: payload.phone },
    { name: "property_neighborhood", value: payload.neighborhood },
    { name: "property_type", value: payload.propertyType },
    { name: "occupancy_status", value: payload.occupancyStatus },
    { name: "service_needed", value: payload.serviceNeeded },
    { name: "preferred_schedule", value: payload.preferredSchedule },
    { name: "budget_range", value: payload.budgetRange },
    { name: "notes", value: payload.notes },
  ];
}

async function sendSlackAlert(payload: ConsultationPayload) {
  const webhookUrl = process.env.CONSULTATION_ALERT_WEBHOOK_URL;

  if (!webhookUrl) {
    return;
  }

  await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text: `New AP consultation lead: ${payload.fullName} | ${payload.neighborhood} | ${payload.serviceNeeded}`,
    }),
  });
}

export async function submitConsultationLead(
  payload: ConsultationPayload,
): Promise<SubmissionResult> {
  const portalId = process.env.HUBSPOT_PORTAL_ID;
  const formId = process.env.HUBSPOT_FORM_ID;
  const webhookUrl = process.env.CRM_WEBHOOK_URL;

  if (portalId && formId) {
    const response = await fetch(
      `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formId}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fields: formatHubSpotFields(payload),
          context: {
            pageName: "AP Luxury Home Concierge Consultation",
            pageUri: "https://apluxuryhomeconcierge.com/book-consultation",
          },
        }),
      },
    );

    if (!response.ok) {
      throw new Error("HubSpot form submission failed.");
    }

    await sendSlackAlert(payload);
    return { ok: true, channel: "hubspot-form" };
  }

  if (webhookUrl) {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        source: "ap-luxury-home-concierge",
        submittedAt: new Date().toISOString(),
        payload,
      }),
    });

    if (!response.ok) {
      throw new Error("CRM webhook submission failed.");
    }

    await sendSlackAlert(payload);
    return { ok: true, channel: "webhook" };
  }

  console.info("Consultation lead captured in development mode.", payload);
  return { ok: true, channel: "development-stub" };
}
