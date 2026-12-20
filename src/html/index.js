

function scrollWindow(distance = (window.innerHeight - 60)){
    window.scrollBy({
        top: distance,
        behavior: "smooth"
    })
}
