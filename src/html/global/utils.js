function scrollWindow(distance = (window.innerHeight - 60)){
    window.scrollBy({
        top: distance,
        behavior: "smooth"
    })
}

function scrollToElement(selector) {
  document.querySelector(selector)?.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}
