document.addEventListener("DOMContentLoaded", () => {
    const select = document.querySelector("#font-select");
    const preview = document.querySelector("#font-preview");
    const source = document.querySelector("#font-source");

    function updateFont() {
        const option = select.selectedOptions[0];
        preview.style.setProperty("--preview-font", `"${option.dataset.name}", "Noto Sans TC", sans-serif`);
        source.href = option.dataset.source;
        source.textContent = `Google Fonts · ${option.dataset.name}`;
    }

    select.addEventListener("change", updateFont);
    updateFont();

    const englishSelect = document.querySelector("#english-font");
    const englishEssay = document.querySelector("#english-essay");
    const englishSource = document.querySelector("#english-source");

    function updateEnglishFont() {
        const option = englishSelect.selectedOptions[0];
        const fallback = option.dataset.fallback || "sans-serif";
        englishEssay.style.setProperty("--preview-font", `"${option.dataset.name}", ${fallback}`);
        englishSource.href = option.dataset.source;
        englishSource.textContent = option.dataset.name;
    }

    englishSelect.addEventListener("change", updateEnglishFont);
    updateEnglishFont();
});
