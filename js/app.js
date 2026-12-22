// js/app.js
import { SorteringsModel } from "./model.js";
import { View } from "./view.js";
import { Controller } from "./controller.js";
document.addEventListener("DOMContentLoaded", () => {
  const controller = new Controller(new SorteringsModel(), new View());
  controller.init();
});
