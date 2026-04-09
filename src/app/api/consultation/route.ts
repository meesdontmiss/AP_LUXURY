import { NextResponse } from "next/server";
import { submitConsultationLead } from "@/lib/crm";
import { validateConsultationPayload } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Record<string, unknown>;
    const validation = validateConsultationPayload(payload);

    if (!validation.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please correct the highlighted fields and try again.",
          errors: validation.errors,
        },
        { status: 400 },
      );
    }

    const result = await submitConsultationLead(validation.data);

    return NextResponse.json({
      ok: result.ok,
      message:
        result.channel === "development-stub"
          ? "Your request has been captured. Add HubSpot or webhook credentials to activate the full CRM pipeline."
          : "Your request has been received. We’ll follow up with next steps and scheduling options shortly.",
    });
  } catch (error) {
    console.error("Consultation submission failed", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not submit the form just now. Please try again or contact AP directly.",
      },
      { status: 500 },
    );
  }
}
