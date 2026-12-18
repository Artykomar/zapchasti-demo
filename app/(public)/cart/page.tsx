import CartContents from "@/src/components/CartContents";
import { siteConfig } from "@/src/server/siteConfig";

export default function CartPage() {
  return (
    <main className="page-shell">
      <section className="page-heading">
        <p className="eyebrow">Корзина Zemazap</p>
        <h1>Проверка заявки</h1>
        <p>
          Проверьте количество деталей. Корзина хранится в этом браузере.
          После отправки менеджер увидит заявку в панели управления. Оплата не требуется.
        </p>
      </section>

      <CartContents maxUrl={siteConfig.maxUrl} />
    </main>
  );
}
