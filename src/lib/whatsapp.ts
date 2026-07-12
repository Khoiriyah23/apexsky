export const APEXSKY_WHATSAPP = "2349167770113";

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