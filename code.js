var sidenav = document.getElementById("mySidenav")
var openBtn = document.getElementById("openBtn")
var closeBtn = document.getElementById("closeBtn")

openBtn.onclick = openNav
closeBtn.onclick = closeNav

function openNav() {
  sidenav.classList.add("active")
  // Animation des éléments du menu
  const menuItems = sidenav.querySelectorAll("a")
  menuItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.1}s`
    item.classList.add("fade-in-left")
  })
}

function closeNav() {
  sidenav.classList.remove("active")
}

// Gestion des sous-menus avec animations
document.querySelectorAll(".sidenav > ul > li").forEach((item) => {
  item.addEventListener("click", function (event) {
    event.stopPropagation()
    if (this.querySelector(".sub-menu")) {
      const subMenu = this.querySelector(".sub-menu")
      subMenu.classList.toggle("active")

      // Animation des sous-éléments
      if (subMenu.classList.contains("active")) {
        const subItems = subMenu.querySelectorAll("a")
        subItems.forEach((subItem, index) => {
          subItem.style.animationDelay = `${index * 0.05}s`
          subItem.classList.add("fade-in-right")
        })
      }
    }
  })
})

document.addEventListener("click", (event) => {
  if (!event.target.closest(".sidenav")) {
    document.querySelectorAll(".sub-menu").forEach((subMenu) => {
      subMenu.classList.remove("active")
    })
  }
})

const section = document.getElementById("section")

const nav = document.getElementById("nav")
window.addEventListener("scroll", (event) => {
  const scroll = this.scrollY
  if (scroll === 0) {
    nav.style["background-color"] = "#5ec6a500"
  } else {
    nav.style["background-color"] = "#5ec6a5"
  }
  console.log(scroll, nav)
})

// Animations au scroll pour les sections
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate")

      // Animation spéciale pour les headers
      if (entry.target.classList.contains("section-header")) {
        entry.target.classList.add("animate")
      }

      // Animation des boutons avec délai
      const buttons = entry.target.querySelectorAll("button")
      buttons.forEach((button, index) => {
        setTimeout(() => {
          button.style.animation = `fadeInUp 0.6s ease-out forwards`
        }, index * 100)
      })

      // Animation des images
      const images = entry.target.querySelectorAll("img, iframe")
      images.forEach((img, index) => {
        setTimeout(() => {
          img.style.animation = `fadeInRight 0.8s ease-out forwards`
        }, index * 200)
      })
    }
  })
}, observerOptions)

// Observer toutes les sections
document
  .querySelectorAll("section, .section-header, .dossier-content, .logement-content, .footer-section")
  .forEach((section) => {
    section.classList.add("animate-on-scroll")
    observer.observe(section)
  })

// Animation de parallax pour la section Parcoursup
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const parallaxSection = document.getElementById("parcoursup")

  if (parallaxSection) {
    const rate = scrolled * -0.5
    parallaxSection.style.backgroundPositionY = `${rate}px`
  }
})

// Animation des compteurs (si vous voulez ajouter des statistiques)
function animateCounter(element, target, duration = 2000) {
  let start = 0
  const increment = target / (duration / 16)

  const timer = setInterval(() => {
    start += increment
    element.textContent = Math.floor(start)

    if (start >= target) {
      element.textContent = target
      clearInterval(timer)
    }
  }, 16)
}

// Animation de révélation au scroll
const revealElements = document.querySelectorAll(".scroll-reveal")
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed")
      }
    })
  },
  { threshold: 0.15 },
)

revealElements.forEach((element) => {
  revealObserver.observe(element)
})

// Animation des boutons au hover avec particules
document.querySelectorAll("button").forEach((button) => {
  button.addEventListener("mouseenter", function () {
    this.style.animation = "pulse 0.6s ease-in-out"
  })

  button.addEventListener("animationend", function () {
    this.style.animation = ""
  })
})

// Animation fluide pour les liens d'ancrage
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Animation de chargement de la page
window.addEventListener("load", () => {
  document.body.classList.add("loaded")

  // Animation séquentielle des éléments
  const elementsToAnimate = document.querySelectorAll(".hero-content > *")
  elementsToAnimate.forEach((element, index) => {
    setTimeout(() => {
      element.style.animation = `fadeInUp 0.8s ease-out forwards`
    }, index * 200)
  })
})
