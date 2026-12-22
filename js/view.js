// js/view.js
export class View {
  constructor() {
    this.categoryFilters = document.querySelector("#category-filters");
    this.searchForm = document.querySelector("#search-form");
    this.searchInput = document.querySelector("#search-input");
    this.searchReset = document.querySelector("#search-reset");
    this.statusMessage = document.querySelector("#status-message");
    this.resultsContainer = document.querySelector("#results-container");
  }
  renderItems(items) {
    if (!this.resultsContainer) return;
    this.resultsContainer.replaceChildren();
    if (!Array.isArray(items) || items.length === 0) return;
    const fragment = document.createDocumentFragment();
    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "guide-card";
      const category = document.createElement("span");
      category.className = "guide-card__category";
      category.textContent = item.category || "Okänd";
      const title = document.createElement("h3");
      title.className = "guide-card__title";
      title.textContent = item.title || "";
      const text = document.createElement("p");
      text.className = "guide-card__text";
      const binText = item.bin ? `Kärl: ${item.bin}. ` : "";
      text.textContent = `${binText}${item.instructions || ""}`.trim();
      card.append(category, title, text);
      fragment.append(card);
    });
    this.resultsContainer.append(fragment);
  }
  renderStatus({ isLoading, error, count, query, category }) {
    if (!this.statusMessage) return;
    if (isLoading) {
      this.statusMessage.textContent = "Laddar sorteringsguide...";
      return;
    }
    if (error) {
      this.statusMessage.textContent = typeof error === "string" ? error : "Ett fel uppstod vid hämtning.";
      return;
    }
    const trimmedQuery = (query || "").trim();
    const parts = [`${count} träffar`];
    if (category && category !== "alla") parts.push(`i kategori "${category}"`);
    if (trimmedQuery) parts.push(`för "${trimmedQuery}"`);
    this.statusMessage.textContent = parts.join(" ");
  }
  setActiveCategory(activeCategory) {
    if (!this.categoryFilters) return;
    this.categoryFilters.querySelectorAll("[data-category]").forEach((button) => {
      const isActive = button.dataset.category === activeCategory;
      button.classList.toggle("main-nav__link--active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }
  getSearchQuery() {
    return this.searchInput ? this.searchInput.value.trim() : "";
  }
  clearSearchInput() {
    if (this.searchInput) this.searchInput.value = "";
  }
  bindSearchSubmit(handler) {
    if (!this.searchForm) return;
    this.searchForm.addEventListener("submit", (e) => { e.preventDefault(); handler(this.getSearchQuery()); });
  }
  bindCategoryClick(handler) {
    if (!this.categoryFilters) return;
    this.categoryFilters.addEventListener("click", (e) => {
      const button = e.target.closest("[data-category]");
      if (button) handler(button.dataset.category || "alla");
    });
  }
  bindSearchReset(handler) {
    if (!this.searchReset) return;
    this.searchReset.addEventListener("click", () => { this.clearSearchInput(); handler(); });
  }
}
