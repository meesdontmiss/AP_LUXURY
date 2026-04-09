export type ConsultationPayload = {
  fullName: string;
  email: string;
  phone: string;
  neighborhood: string;
  propertyType: string;
  occupancyStatus: string;
  serviceNeeded: string;
  preferredSchedule: string;
  budgetRange: string;
  notes: string;
};

export type ValidationResult =
  | { success: true; data: ConsultationPayload }
  | { success: false; errors: Partial<Record<keyof ConsultationPayload, string>> };

export const consultationInitialValues: ConsultationPayload = {
  fullName: "",
  email: "",
  phone: "",
  neighborhood: "",
  propertyType: "",
  occupancyStatus: "",
  serviceNeeded: "",
  preferredSchedule: "",
  budgetRange: "",
  notes: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalize(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function parseConsultationPayload(
  payload: Record<string, unknown>,
): ConsultationPayload {
  return {
    fullName: normalize(payload.fullName),
    email: normalize(payload.email).toLowerCase(),
    phone: normalize(payload.phone),
    neighborhood: normalize(payload.neighborhood),
    propertyType: normalize(payload.propertyType),
    occupancyStatus: normalize(payload.occupancyStatus),
    serviceNeeded: normalize(payload.serviceNeeded),
    preferredSchedule: normalize(payload.preferredSchedule),
    budgetRange: normalize(payload.budgetRange),
    notes: normalize(payload.notes),
  };
}

export function validateConsultationPayload(
  payload: Record<string, unknown>,
): ValidationResult {
  const data = parseConsultationPayload(payload);
  const errors: Partial<Record<keyof ConsultationPayload, string>> = {};

  if (data.fullName.length < 2) {
    errors.fullName = "Please provide your full name.";
  }

  if (!emailPattern.test(data.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (data.phone.length < 7) {
    errors.phone = "Please enter a phone number.";
  }

  if (!data.neighborhood) {
    errors.neighborhood = "Please share the property neighborhood.";
  }

  if (!data.propertyType) {
    errors.propertyType = "Please select a property type.";
  }

  if (!data.occupancyStatus) {
    errors.occupancyStatus = "Please select the occupancy status.";
  }

  if (!data.serviceNeeded) {
    errors.serviceNeeded = "Please select the service you need.";
  }

  if (!data.preferredSchedule) {
    errors.preferredSchedule = "Please select a preferred schedule.";
  }

  if (!data.budgetRange) {
    errors.budgetRange = "Please select a budget range.";
  }

  if (data.notes.length > 1500) {
    errors.notes = "Please keep notes under 1500 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return { success: true, data };
}
