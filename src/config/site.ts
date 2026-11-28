/**
 * ─────────────────────────────────────────────────────────────
 *  LAMOR OFFICE — контакты и настройки сайта
 *  Заполните поля ниже. Пустые поля автоматически скрываются
 *  на сайте, поэтому неработающих ссылок не будет.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: "Lamor Office",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://lamor-office.kz",
  description:
    "Lamor Office — внешний production-отдел для дизайнеров интерьера и студий. 3D-визуализация, 3D-туры, рабочие чертежи, сметы и спецификации. Работаем удалённо по всему Казахстану.",

  /** Номер WhatsApp только цифрами, без +, например "77011234567".
   *  Если оставить пустым — WhatsApp откроется с готовым текстом и выбором контакта. */
  whatsappNumber: "",

  /** Ссылка на Instagram, например "https://instagram.com/lamor.office" */
  instagram: "",
  /** Телефон для отображения, например "+7 701 123 45 67" */
  phone: "",
  /** Почта, например "hello@lamor.kz" */
  email: "",

  region: "Работаем с дизайнерами и студиями по всему Казахстану",

  whatsappMessage:
    "Здравствуйте! Хочу попробовать сотрудничество с Lamor Office. Есть проект интерьера, хотел бы передать одну комнату на визуализацию. Подскажите, пожалуйста, как начать?",
};

export function waLink(text: string = site.whatsappMessage) {
  const base = site.whatsappNumber
    ? `https://wa.me/${site.whatsappNumber.replace(/\D/g, "")}`
    : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(text)}`;
}

export function telLink(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export const nav = [
  { href: "#services", label: "Услуги" },
  { href: "#work", label: "Работы" },
  { href: "#process", label: "Процесс" },
  { href: "#faq", label: "Вопросы" },
];
