import FavoritesContents from "@/src/components/FavoritesContents";

export default function FavoritesPage() {
  return (
    <main className="page-shell">
      <section className="page-heading">
        <p className="eyebrow">Избранное Zemazap</p>
        <h1>Сохраненные позиции</h1>
        <p>
          Сохранённые детали доступны только в этом браузере. Их можно добавить в корзину перед отправкой заявки.
        </p>
      </section>

      <FavoritesContents />
    </main>
  );
}
