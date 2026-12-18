import { CreditCard, PackageCheck, RotateCcw, Truck } from "lucide-react";
import { LegalDocumentBody } from "@/src/components/PublishedLegalDocument";
import { getPublishedLegalDocuments } from "@/src/server/django/siteSettings";

const steps = [
  { icon: PackageCheck, title: "Резерв", text: "Наличие и срок резерва подтверждает менеджер." },
  { icon: CreditCard, title: "Оплата", text: "В демоверсии можно отправить заявку без оплаты." },
  { icon: Truck, title: "Доставка", text: "Укажите город, чтобы уточнить доступные способы получения." },
  { icon: RotateCcw, title: "Возврат", text: "Сохраните упаковку и документы на деталь. Условия возврата уточните до оформления заказа." }
];

export const dynamic = "force-dynamic";

export default async function DeliveryPage() {
  const documents = await getPublishedLegalDocuments(["delivery", "payment", "warranty", "returns"]);
  const hasCompleteConditions = documents.length === 4;

  return (
    <main className="page-shell">
      <section className="page-heading">
        <p className="eyebrow">Доставка, оплата и гарантии</p>
        <h1>{hasCompleteConditions ? "Доставка, оплата, гарантия и возвраты" : "Как получить заказ"}</h1>
        <p>
          {hasCompleteConditions
            ? "Ниже опубликованы действующие условия магазина."
            : "Здесь показан пример оформления заказа. Демонстрационные товары не отправляются."}
        </p>
      </section>

      {hasCompleteConditions ? (
        <section className="info-grid">
          {documents.map((document) => (
            <article className="legal-text" key={document.kind}>
              <h2>{document.title}</h2>
              <p>Версия: {document.version}</p>
              <LegalDocumentBody document={document} />
            </article>
          ))}
        </section>
      ) : (
        <section className="info-grid info-grid--four">
          {steps.map(({ icon: Icon, title, text }) => (
            <article key={title} className="info-panel">
              <Icon size={26} aria-hidden="true" />
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
