import { site } from "./site-config";

export function waUrl(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function askAbout(topic: string) {
  return waUrl(`Hello ${site.doctor.name}, I would like to ask about ${topic}. Sent from ${site.domain}`);
}

export const bookUrl = waUrl(
  `Hello ${site.doctor.name}, I would like to request an appointment at ${site.clinicName}. Sent from ${site.domain}`,
);
