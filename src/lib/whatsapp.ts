// Central WhatsApp helper so the number and message format live in one place.
export const APEXSKY_WHATSAPP = "2348000000000"; // placeholder — replace with real line

export function whatsappUrl(message: string): string {
  return `https://wa.me/${APEXSKY_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export function inquireUrl(propertyTitle: string, propertyId: string): string {
  return whatsappUrl(
    `Hello Apexsky, I'd like more information about "${propertyTitle}" (ref: ${propertyId}).`,
  );
}
