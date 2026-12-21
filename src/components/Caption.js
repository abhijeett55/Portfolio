import { sounds } from "../config/SoundManager";

export class Caption {
    constructor() {
        this.el = document.createElement("div");
        this.el.className = "planet-caption";
        this.el.innerHTML = `
            <div class="planet-caption-name"></div>
            <div class="planet-caption-year"></div>
        `;
        document.body.appendChild(this.el);
        this.nameEl = this.el.querySelector(".planet-caption-name");
        this.yearEl = this.el.querySelector(".planet-caption-year");
        this.timer = null;
    }

    show(name, year = "") {
        clearInterval(this.timer);
        const nameText = String(name);
        const yearText = String(year);
        this.nameEl.textContent = "";
        this.yearEl.textContent = "";
        this.el.classList.add("show");
        let n = 0, y = 0;

        this.timer = setInterval(() => {
            if (n < nameText.length) {
                n++;
                this.nameEl.textContent = nameText.slice(0, n);
            } else if (y < yearText.length) {
                y++;
                this.yearEl.textContent = yearText.slice(0, y);
            } else {
                clearInterval(this.timer);
                this.timer = null;
                return;
            }
            sounds.play("type", { volume: 0.3 });
        }, 60);
    }

    hide() {
        clearInterval(this.timer);
        this.el.classList.remove("show");
    }

    dispose() {
        clearInterval(this.timer);
        this.el.remove();
    }
}