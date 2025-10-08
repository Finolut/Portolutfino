// NAVBAR SCROLL EFFECT
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar")
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }

  // ACTIVE LINK HIGHLIGHT
  const sections = document.querySelectorAll("section")
  const navLinks = document.querySelectorAll("nav ul li a")

  sections.forEach((sec) => {
    const top = window.scrollY
    const offset = sec.offsetTop - 150
    const height = sec.offsetHeight
    const id = sec.getAttribute("id")

    if (top >= offset && top < offset + height) {
      navLinks.forEach((link) => {
        link.classList.remove("active")
        document.querySelector("nav ul li a[href*=" + id + "]").classList.add("active")
      })
    }
  })
  ;(() => {
    const track = document.getElementById("projectsTrack")
    if (!track) return

    // Convert vertical wheel to horizontal scroll for better UX
    track.addEventListener(
      "wheel",
      (e) => {
        // Only hijack when vertical scroll is dominant
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault()
          track.scrollLeft += e.deltaY
        }
      },
      { passive: false },
    )

    let autoScrollEnabled = true

    // Pause on hover (including when over any card inside)
    track.addEventListener("mouseenter", () => (autoScrollEnabled = false))
    track.addEventListener("mouseleave", () => (autoScrollEnabled = true))

    // Auto-scroll loop (slow)
    let lastTime = 0
    function loop(ts) {
      const dt = ts - lastTime
      lastTime = ts

      if (autoScrollEnabled) {
        // 0.4px per frame approx (adjusted by time delta for consistency)
        const speed = 0.04 // px per ms
        track.scrollLeft += speed * (dt || 16)

        // Loop back to start when reaching end
        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 1) {
          track.scrollLeft = 0
        }
      }

      requestAnimationFrame(loop)
    }
    requestAnimationFrame(loop)
  })()
})
