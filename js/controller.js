// js/controller.js
export class Controller {
  constructor(model, view) { this.model = model; this.view = view; }
  init() {
    this.model.subscribe((state) => this.handleStateChange(state));
    this.view.bindSearchSubmit((query) => this.model.fetchItems(query, this.model.getState().currentCategory));
    this.view.bindCategoryClick((category) => this.model.fetchItems(this.view.getSearchQuery(), category));
    this.view.bindSearchReset(() => this.model.fetchItems("", this.model.getState().currentCategory));
    const initialState = this.model.getState();
    this.handleStateChange(initialState);
    this.model.fetchItems(initialState.currentQuery || "", initialState.currentCategory || "alla");
  }
  handleStateChange(state) {
    const { items = [], isLoading = false, error = null, currentQuery = "", currentCategory = "alla" } = state;
    this.view.setActiveCategory(currentCategory);
    this.view.renderItems(items);
    this.view.renderStatus({ isLoading, error, count: items.length, query: currentQuery, category: currentCategory });
  }
}
