window.addEventListener("DOMContentLoaded", () => {
    document.documentElement.lang = "zh-TW";
    const footer = document.createElement("footer");

    footer.innerHTML = `
        &copy; 2026-2027 Justmore5mins. Licensed under &nbsp;
        <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">
        CC BY-NC-SA 4.0
        </a>.
    `;

    document.body.append(footer);

    const nav = document.createElement("nav");

    nav.innerHTML = `
        <div class="desktop">
            <div class="left">
                <a href="/"><h1>這是一個（不）完整的特殊選才資源網</h1></a>

            </div>
            <div class="right">
                <a href="/preface/index.html"><h1>特選前須知</h1></a> 
                <a href="/instructions/index.html"><h1>特選準備指南</h1></a> 
                <a href="/experience/index.html"><h1>各路電神的特選心得</h1></a> 
            </div>
        </div>
        <div class="mobile">
            <details>
                <summary>一個（不）完整的特殊選才資源網</summary>
                <div class="contents"> 
                    <a href="/preface/index.html"><h1>特選前須知</h1></a> 
                    <a href="/instructions/index.html"><h1>特選準備指南</h1></a> 
                    <a href="/experience/index.html"><h1>各路電神的特選心得</h1></a> 
                    <a href="/"><h1>首頁</h1></a>
                </div>
            </details>
        </div>
    `;

    document.body.insertAdjacentElement("afterbegin", nav);

});
