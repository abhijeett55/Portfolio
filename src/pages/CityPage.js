
export class CityPage {
  constructor(onBack) {
    this.el = document.createElement("div");
    this.el.className = "city-page";
    this.el.innerHTML = `
      <button class="city-back">← Back to Earth</button>
      <h1 class="city-title"></h1>
      <div class="city-content"></div>
    `;
    this.title = this.el.querySelector(".city-title");
    this.content = this.el.querySelector(".city-content");
    this.el.querySelector(".city-back").addEventListener("click", onBack);
    document.body.appendChild(this.el);
  }

  show(city) {
    this.title.textContent = city;
    this.content.innerHTML = `<p>${city} page coming soon.</p>`; // build this out later
    this.el.classList.add("show");
  }

  hide() {
    this.el.classList.remove("show");
  }

  dispose() {
    this.el.remove();
  }
}