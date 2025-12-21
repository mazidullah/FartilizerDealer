document.querySelectorAll("body > nav > [data-navitem]").forEach(navitem => {
  navitem.addEventListener("click", e => {
    let activeNav = e.target.closest("nav").querySelector(".active")
    let activeWidnow = document.querySelector("body > main > .window.shown")

    let currentNav = e.target.closest("[data-navitem]")
    let currentWidnow = document.querySelector(`#${currentNav.dataset.id}`)

    if (currentNav === activeNav) return

    activeNav.classList.remove("active")
    activeWidnow.classList.remove("shown")
    activeWidnow.classList.add("hidden")

    currentNav.classList.add("active")
    currentWidnow.classList.remove("hidden")
    currentWidnow.classList.add("shown")
  })
})
