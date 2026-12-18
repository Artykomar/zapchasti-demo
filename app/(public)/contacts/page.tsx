import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import TwoGisMap from "@/src/components/TwoGisMap";
import { hasPublicLegalEntity, siteConfig } from "@/src/server/siteConfig";

export default function ContactsPage() {
  const legalReady = hasPublicLegalEntity();
  const mapCenter: [number, number] = [siteConfig.mapLongitude, siteConfig.mapLatitude];

  return (
    <main className="page-shell">
      <section className="page-heading">
        <p className="eyebrow">Контакты {siteConfig.brandName}</p>
        <h1>Как связаться с магазином</h1>
        <p>
          В демонстрационной версии контакты и точка на карте приведены для примера.
        </p>
      </section>

      <section className="contact-grid">
        <div className="contact-item">
          <Phone size={24} aria-hidden="true" />
          <h2>Телефон</h2>
          <p>
            {siteConfig.phoneHref ? (
              <a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phoneLabel}</a>
            ) : siteConfig.phoneLabel}
          </p>
        </div>
        <div className="contact-item">
          <Mail size={24} aria-hidden="true" />
          <h2>Email</h2>
          <p>
            <a href={`mailto:${siteConfig.publicEmail}`}>{siteConfig.publicEmail}</a>
          </p>
        </div>
        <div className="contact-item">
          <MessageCircle size={24} aria-hidden="true" />
          <h2>MAX</h2>
          <p>
            {siteConfig.maxUrl ? (
              <a href={siteConfig.maxUrl}>Написать в MAX</a>
            ) : (
              "Чат не подключён. Воспользуйтесь формой заявки."
            )}
          </p>
        </div>
        <div className="contact-item">
          <Clock size={24} aria-hidden="true" />
          <h2>График</h2>
          <p>{siteConfig.businessHours}</p>
        </div>
      </section>

      <section className="contact-wide">
        <div>
          <MapPin size={26} aria-hidden="true" />
          <h2>Склад и выдача</h2>
          <p>
            {siteConfig.address ||
              "Самовывоз в демоверсии недоступен."}
          </p>
        </div>
        <Link className="secondary-action" href="/request">
          Оставить заявку
        </Link>
      </section>

      <TwoGisMap
        address={siteConfig.mapAddress}
        apiKey={siteConfig.twoGisMapglKey}
        center={mapCenter}
        mapUrl={siteConfig.twoGisMapUrl}
        zoom={siteConfig.mapZoom}
      />

      <section className="legal-text">
        <h2>Реквизиты продавца</h2>
        {legalReady ? (
          <ul>
            <li>Продавец: {siteConfig.legalName}</li>
            <li>ИНН: {siteConfig.legalInn}</li>
            <li>ОГРН/ОГРНИП: {siteConfig.legalOgrn || "будет указан после финализации"}</li>
            {siteConfig.legalKpp ? <li>КПП: {siteConfig.legalKpp}</li> : null}
            {siteConfig.legalAddress ? <li>Юридический адрес: {siteConfig.legalAddress}</li> : null}
            <li>Email для претензий: {siteConfig.claimsEmail}</li>
          </ul>
        ) : (
          <p>
            Демонстрационная витрина не принимает платежи.
          </p>
        )}
      </section>
    </main>
  );
}
