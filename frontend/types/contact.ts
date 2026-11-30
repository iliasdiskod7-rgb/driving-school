// Mirrors CreateContactMessageRequest / CreatePreRegistrationRequest. `website` is the honeypot (keep empty).
export interface CreateContactMessageRequest {
  fullName: string;
  email: string;
  phoneNumber?: string;
  subject?: string;
  message: string;
  consentGiven: boolean;
  website?: string;
}

export interface CreatePreRegistrationRequest {
  fullName: string;
  email: string;
  phoneNumber: string;
  licenseCategorySlug: string;
  preferredContactTime?: string;
  message?: string;
  consentGiven: boolean;
  website?: string;
}
