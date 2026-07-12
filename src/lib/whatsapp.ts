export const APEXSKY_WHATSAPP = "2348000000000"; // placeholder — replaced by live company_profile.whatsapp_number where wired

export function whatsappUrl(message: string, number: string = APEXSKY_WHATSAPP): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function inquireUrl(
  propertyTitle: string,
  propertyId: string,
  number: string = APEXSKY_WHATSAPP,
): string {
  return whatsappUrl(
    `Hello Apexsky, I'd like more information about "${propertyTitle}" (ref: ${propertyId}).`,
    number,
  );
}