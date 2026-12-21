window.addEventListener("DOMContentLoaded", () => {
    document.documentElement.lang = "zh-TW";
    const footer = document.createElement("footer");

    footer.innerHTML = `
        &copy; 2026-2027 Justmore5mins, Licensed under &nbsp;
        <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">
        CC BY-NC-ND 4.0
        </a>.
    `;

    document.body.append(footer);

    const nav = document.createElement("nav");

    nav.innerHTML = `
        <div class="left">
        <a href="/" style='color:white;'><h1>一個（不）完整的特殊選才資源網</h1></a>
        </div>

        <div class="right">
        <a href="/preface/index.html">
            <h1>你應該要知道的事</h1>
        </a>
        <a href="/instructions/index.html">
            <h1>特選準備指南</h1>
        </a>
        <a href="/experience/index.html">
            <h1>我的特選心得</h1>
        </a>
        </div>
    `;

    //document.body.insertAdjacentElement("afterbegin", nav);
});
