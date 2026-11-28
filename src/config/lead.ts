export const SERVICES = ["3D-визуализация", "3D-тур", "Рабочие чертежи", "Сметы и спецификации"] as const;

export const UPLOAD = {
  maxFiles: 8,
  /** total upload size in MB (note: Vercel serverless functions accept ≈4.5 MB per request) */
  maxTotalMb: Number(process.env.LEAD_MAX_UPLOAD_MB || 15),
  accept: ".pdf,.jpg,.jpeg,.png,.webp,.heic,.dwg,.dxf,.zip,.rar,.skp,.pln",
};

export type LeadInput = {
  name: string;
  contact: string;
  city?: string;
  room?: string;
  services: string[];
  message?: string;
};

export function leadToText(l: LeadInput) {
  return [
    `Имя: ${l.name}`,
    `Контакт: ${l.contact}`,
    l.city && `Город: ${l.city}`,
    `Услуги: ${l.services.join(", ") || "—"}`,
    l.room && `Помещение: ${l.room}`,
    l.message && `Комментарий: ${l.message}`,
  ]
    .filter(Boolean)
    .join("\n");
}
