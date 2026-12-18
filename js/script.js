* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  background: #f7f8fa;
  color: #14171a;
  line-height: 1.5;
  padding: 48px 20px 80px;
}

.container {
  max-width: 1180px;
  margin: 0 auto;
}

/* Шапка */
.page-header {
  text-align: center;
  margin-bottom: 28px;
}

.page-header h1 {
  font-size: 2.6rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #14171a;
}

.count {
  margin-top: 10px;
  font-size: 0.95rem;
  color: #6b7280;
}

/* Переключатель вида */
.toolbar {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-bottom: 20px;
}

.view-btn {
  width: 34px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: #6b7280;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}

.view-btn:hover {
  background: #e9ecef;
  color: #14171a;
}

.view-btn.active {
  background: #e2e6ea;
  color: #14171a;
}

/* Сетка */
.cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

/* Карточка */
.card {
  background: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.05);
  transition: box-shadow 0.2s, transform 0.2s;
}

.card:hover {
  box-shadow: 0 8px 20px rgba(16, 24, 40, 0.09);
  transform: translateY(-2px);
}

.card-link {
  display: block;
  text-decoration: none;
  color: inherit;
  height: 100%;
}

.card-thumb {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: #e9ecef;
}

.card-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.card-body {
  padding: 16px 18px 20px;
}

.tag {
  display: inline-block;
  background: #e9ecef;
  color: #495057;
  font-size: 0.78rem;
  font-weight: 500;
  padding: 3px 10px;
  border-radius: 999px;
  margin-bottom: 10px;
}

.card-body h2 {
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.35;
  color: #14171a;
  margin-bottom: 8px;
}

.excerpt {
  font-size: 0.9rem;
  color: #6b7280;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Режим списка */
.cards-grid.list-view {
  grid-template-columns: 1fr;
}

.cards-grid.list-view .card-link {
  display: flex;
  gap: 20px;
  align-items: center;
  padding: 14px;
}

.cards-grid.list-view .card-thumb {
  width: 220px;
  flex-shrink: 0;
  aspect-ratio: 16 / 10;
  border-radius: 8px;
}

.cards-grid.list-view .card-body {
  padding: 0;
}

/* Адаптивность */
@media (max-width: 960px) {
  .cards-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  body {
    padding: 28px 14px 60px;
  }

  .page-header h1 {
    font-size: 2rem;
  }

  .cards-grid {
    grid-template-columns: 1fr;
  }

  .cards-grid.list-view .card-link {
    flex-direction: column;
    align-items: stretch;
  }

  .cards-grid.list-view .card-thumb {
    width: 100%;
  }
}