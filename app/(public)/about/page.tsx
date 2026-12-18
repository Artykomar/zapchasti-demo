import Link from "next/link";
import { CheckCircle2, PackageSearch, ShieldCheck, Truck } from "lucide-react";

const values = [
  "Марку, модель и год выпуска автомобиля",
  "Номер детали или артикул производителя",
  "Что важно при выборе аналога",
  "Желаемое состояние и количество деталей"
];

export default function AboutPage() {
  return (
    <main className="page-shell">
      <section className="page-heading">
        <p className="eyebrow">О компании</p>
        <h1>Как работает подбор в Zemazap</h1>
        <p>
          Начните с поиска по номеру детали. Если номер неизвестен, укажите модель автомобиля и опишите, что нужно заменить.
        </p>
      </section>

      <section className="info-grid">
        <article className="info-panel">
          <PackageSearch size={26} aria-hidden="true" />
          <h2>Каталог</h2>
          <p>Марки, модели, категории, артикулы, аналоги, состояние и сроки поставки.</p>
        </article>
        <article className="info-panel">
          <ShieldCheck size={26} aria-hidden="true" />
          <h2>Проверка</h2>
          <p>Перед заказом менеджер сверяет номер, фото, комплектность, наличие и гарантию.</p>
        </article>
        <article className="info-panel">
          <Truck size={26} aria-hidden="true" />
          <h2>Доставка</h2>
          <p>Способ и срок получения зависят от наличия на складе и города доставки.</p>
        </article>
      </section>

      <section className="workspace workspace--split">
        <div>
          <div className="section-heading">
            <p className="eyebrow">Подбор детали</p>
            <h2>Что указать в заявке</h2>
          </div>
          <ul className="check-list">
            {values.map((item) => (
              <li key={item}>
                <CheckCircle2 size={20} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <aside className="process-panel">
          <h3>Знаете артикул?</h3>
          <p>
            Введите его в поиск и сравните найденные позиции по цене и состоянию.
          </p>
          <Link className="secondary-action" href="/catalog">
            Смотреть каталог
          </Link>
        </aside>
      </section>
    </main>
  );
}
