window.onload = function(){
    const el = document.querySelector("select");

    el.addEventListener("change", () =>{
        document.querySelector("section").className = el.value;
    })
}
