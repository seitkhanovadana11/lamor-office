import { nav, site, telLink, waLink } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__cols">
          <div className="footer__col">
            <p className="label label--soft">Lamor Office</p>
            <p style={{ fontFamily: "var(--serif)", fontSize: "clamp(1.6rem,2.4vw,2.4rem)", lineHeight: 1.15, maxWidth: "22ch" }}>
              Внешний production-отдел для дизайнеров интерьера и студий.
            </p>
          </div>
          <nav className="footer__col" aria-label="Навигация в подвале">
            <p className="label label--soft">Разделы</p>
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="link-line">
                {n.label}
              </a>
            ))}
            <a href="#request" className="link-line">
              Одна комната
            </a>
          </nav>
          <div className="footer__col">
            <p className="label label--soft">Связь</p>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="link-line">
              WhatsApp
            </a>
            {site.instagram && (
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="link-line">
                Instagram
              </a>
            )}
            {site.phone && (
              <a href={telLink(site.phone)} className="link-line">
                {site.phone}
              </a>
            )}
            {site.email && (
              <a href={`mailto:${site.email}`} className="link-line">
                {site.email}
              </a>
            )}
          </div>
          <div className="footer__col">
            <p className="label label--soft">География</p>
            <p>Работаем по Казахстану</p>
            <p className="body">Удалённо — с дизайнерами и студиями из любого города.</p>
          </div>
        </div>

        <div className="footer__brand" aria-hidden="true">
          <span>Lamor</span> <span className="it">Office</span>
        </div>

        <div className="footer__legal label">
          <span>© {year} Lamor Office</span>
          <span>3D-визуализация · 3D-туры · Рабочие чертежи · Сметы</span>
          <a href="#top" className="link-line">
            Наверх ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
