import Link from "next/link";
import { MessageSquare } from "lucide-react";

export default function ReviewsPage() {
  return (
    <main className="page-shell">
      <section className="page-heading">
        <p className="eyebrow">Отзывы</p>
        <h1>Пока нет опубликованных отзывов</h1>
      </section>

      <section className="contact-wide">
        <div>
          <MessageSquare size={26} aria-hidden="true" />
          <h2>Нужна помощь с подбором?</h2>
          <p>Оставьте заявку — менеджер сверит номер детали, совместимость, цену и срок.</p>
        </div>
        <Link className="secondary-action" href="/request">
          Оставить заявку
        </Link>
      </section>
    </main>
  );
}
