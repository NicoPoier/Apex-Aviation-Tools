(function () {
    const STORAGE_KEY = "apex-theme";
    const ORDER = ["auto", "light", "dark"];
    const LABELS = {
        auto: "主題：自動",
        light: "主題：淺色",
        dark: "主題：深色"
    };

    function getSavedMode() {
        const v = localStorage.getItem(STORAGE_KEY);
        return ORDER.includes(v) ? v : "auto";
    }

    function isDark(mode) {
        if (mode === "dark") return true;
        if (mode === "light") return false;
        return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }

    function applyMode(mode) {
        localStorage.setItem(STORAGE_KEY, mode);
        if (mode === "auto") {
            document.documentElement.removeAttribute("data-theme");
        } else {
            document.documentElement.setAttribute("data-theme", mode);
        }

        const effectiveDark = isDark(mode);
        document.documentElement.classList.toggle("apex-dark", effectiveDark);

        document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
            btn.textContent = LABELS[mode];
            btn.setAttribute("aria-pressed", String(effectiveDark));
        });

        window.dispatchEvent(
            new CustomEvent("apex-theme-change", {
                detail: { mode, dark: effectiveDark }
            })
        );
    }

    document.addEventListener("DOMContentLoaded", () => {
        applyMode(getSavedMode());

        document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const next = ORDER[(ORDER.indexOf(getSavedMode()) + 1) % ORDER.length];
                applyMode(next);
            });
        });

        window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
            if (getSavedMode() === "auto") {
                applyMode("auto");
            }
        });
    });
})();