"use client";

import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  Cog,
  PackageSearch,
  Search,
  ShieldCheck,
  Truck
} from "lucide-react";
import ProductActions from "@/src/components/ProductActions";
import type { Brand, Category, Part } from "@/src/data/catalog";
import { formatPrice, getPartSearchText, getProductPath } from "@/src/data/catalog";
import { useState } from "react";

type HomePageClientProps = {
  brands: Brand[];
  categories: Category[];
  parts: Part[];
};

export default function HomePageClient({ brands, categories, parts }: HomePageClientProps) {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const models = brands.find((item) => item.slug === brand)?.models ?? [];
  const quickStats = [
    { label: "марок в каталоге", value: `${brands.length}` },
    { label: "товарных категорий", value: `${categories.length}` },
    { label: "формат заказа", value: "заявка" }
  ];

  const search = (query.trim() || model).toLowerCase();
  const filteredParts = parts
    .filter((part) => (!brand || part.brandSlug === brand) && getPartSearchText(part).includes(search))
    .slice(0, 8);

  return (
    <main>
      <section className="hero hero--market">
        <div className="gear-backdrop" aria-hidden="true">
          <span className="gear gear--one" />
          <span className="gear gear--two" />
          <span className="gear gear--three" />
        </div>
        <div className="hero__overlay" />
        <div className="hero__content hero__content--market">
          <div className="hero__copy">
            <p className="eyebrow">Zemazap · Демокаталог</p>
            <h1>Запчасти для вашего автомобиля</h1>
            <p>
              Найдите деталь по артикулу или выберите марку и модель.
              Менеджер проверит совместимость, цену и срок поставки до оплаты.
            </p>
            <div className="hero-actions">
              <Link href="/catalog">
                <Search size={18} aria-hidden="true" />
                Каталог
              </Link>
              <Link href="/cart">
                <PackageSearch size={18} aria-hidden="true" />
                Корзина
              </Link>
            </div>
          </div>

          <form className="parts-search" action="/catalog">
            <div className="parts-search__head">
              <Search size={22} aria-hidden="true" />
              <div>
                <h2>Найти запчасть</h2>
                <p>Введите номер, артикул или выберите автомобиль</p>
              </div>
            </div>

            <label className="parts-search__query" htmlFor="global-search">
              Номер детали, артикул или название
              <input
                id="global-search"
                name="q"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setModel("");
                }}
                placeholder="Например: ZP-LGT-5015L"
              />
            </label>

            <div className="parts-search__grid parts-search__grid--two">
              <label>
                Марка
                <select
                  name="brand"
                  value={brand}
                  onChange={(event) => {
                    setBrand(event.target.value);
                    setModel("");
                  }}
                >
                  <option value="">Все марки</option>
                  {brands.map((item) => (
                    <option key={item.slug} value={item.slug}>{item.name}</option>
                  ))}
                </select>
              </label>

              <label>
                Модель
                <select name="model" disabled={!brand || !!query.trim()} value={model} onChange={(event) => setModel(event.target.value)}>
                  <option value="">Все модели</option>
                  {models.map((item) => (
                    <option key={item.name}>{item.name}</option>
                  ))}
                </select>
              </label>
            </div>

            <button type="submit" className="parts-search__submit">
              Перейти к результатам
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </form>
        </div>
      </section>

      <section className="quick-stats" aria-label="Ключевые особенности">
        {quickStats.map((item) => (
          <div key={item.label} className="quick-stat">
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <section className="workspace">
        <div className="section-heading">
          <p className="eyebrow">Марки</p>
          <h2>Выберите марку автомобиля</h2>
        </div>

        <div className="brand-cloud brand-cloud--large" aria-label="Популярные марки">
          {brands.map((item) => (
            <Link key={item.name} href={`/product-category/${item.slug}`}>
              {item.name}
              <span>Моделей — {item.models.length}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="workspace workspace--split">
        <div>
          <div className="section-heading">
            <p className="eyebrow">Категории</p>
            <h2>Поиск по категории</h2>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <Link key={category.name} className="category-card" href={{ pathname: "/catalog", query: { category: category.slug } }}>
                <ClipboardList size={22} aria-hidden="true" />
                <strong>{category.name}</strong>
                <span>{category.description}</span>
              </Link>
            ))}
          </div>
        </div>

        <aside className="process-panel">
          <ShieldCheck size={28} aria-hidden="true" />
          <h3>Как оформить заявку</h3>
          <p>
            Добавьте детали в корзину, укажите количество и оставьте контакт для связи.
            Для демонстрации используйте вымышленные данные.
          </p>
          <Link className="secondary-action" href="/cart">
            Открыть корзину
          </Link>
        </aside>
      </section>

      <section className="workspace">
        <div className="section-heading section-heading--row">
          <div>
            <p className="eyebrow">Каталог</p>
            <h2>{search || brand ? "Результаты подбора" : "Запчасти в каталоге"}</h2>
          </div>
          <Link className="text-action" href="/catalog">
            Весь каталог
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <div className="product-grid">
          {filteredParts.length > 0 ? (
            filteredParts.map((part) => (
              <article key={part.id} className="product-card">
                <Link href={getProductPath(part)} className="product-card__visual" aria-label={part.name}>
                  <Cog size={42} aria-hidden="true" />
                  <span>{part.category}</span>
                </Link>
                <div className="product-card__body">
                  <span className="tag">{part.quality}</span>
                  <h3>
                    <Link href={getProductPath(part)}>{part.name}</Link>
                  </h3>
                  <dl>
                    <div>
                      <dt>Номер</dt>
                      <dd>{part.oem}</dd>
                    </div>
                    <div>
                      <dt>Марка</dt>
                      <dd>{part.brand}</dd>
                    </div>
                    <div>
                      <dt>Срок</dt>
                      <dd>{part.availability}</dd>
                    </div>
                  </dl>
                  <div className="product-card__footer">
                    <strong>{formatPrice(part.price)}</strong>
                    <ProductActions part={part} compact />
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="empty-state">
              <h3>Пока нет точного совпадения</h3>
              <p>Оставьте номер детали, название или данные автомобиля, и менеджер проверит поставщиков вручную.</p>
              <Link href="/request">Оставить запрос</Link>
            </div>
          )}
        </div>
      </section>

      <section className="workspace workspace--split">
        <aside className="process-panel process-panel--teal">
          <ShieldCheck size={28} aria-hidden="true" />
          <h3>Проверка перед заказом</h3>
          <p>
            Для каждой заявки менеджер сверяет номер детали, применимость, актуальную цену,
            наличие у поставщика и условия гарантии.
          </p>
          <Link className="secondary-action" href="/request">
            Отправить запрос
          </Link>
        </aside>
        <aside className="process-panel">
          <Truck size={28} aria-hidden="true" />
          <h3>Доставка и гарантии</h3>
          <p>
            Узнайте, как согласовать способ доставки и что проверить при получении детали.
          </p>
          <Link className="secondary-action" href="/delivery">
            Условия
          </Link>
        </aside>
      </section>
    </main>
  );
}
