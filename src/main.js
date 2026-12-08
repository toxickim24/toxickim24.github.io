import { animate, inView, stagger } from 'motion'
import { createIcons, Globe, Code2, Zap, GitBranch, Cpu, Server, Database, Menu, X, ArrowRight, ExternalLink, Mail, Phone, Facebook, ChevronLeft, ChevronRight } from 'lucide'

// ─── Lucide icons ────────────────────────────────────────────────────────────
createIcons({
  icons: { Globe, Code2, Zap, GitBranch, Cpu, Server, Database, Menu, X, ArrowRight, ExternalLink, Mail, Phone, Facebook, ChevronLeft, ChevronRight },
})

// ─── Footer year ─────────────────────────────────────────────────────────────
const yearEl = document.getElementById('footer-year')
if (yearEl) yearEl.textContent = new Date().getFullYear()

// ─── Reduced motion check ────────────────────────────────────────────────────
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// ─── Set all animated elements visible immediately if reduced motion ─────────
if (prefersReducedMotion) {
  document.querySelectorAll('[data-animate]').forEach((el) => {
    el.style.opacity = '1'
    el.style.transform = 'none'
  })
}

// ─── Header scroll opacity + reading progress ────────────────────────────────
const header = document.getElementById('site-header')
const progressBar = document.getElementById('reading-progress')

function updateHeader() {
  if (window.scrollY > 20) {
    header.classList.add('scrolled')
  } else {
    header.classList.remove('scrolled')
  }
  if (progressBar) {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight
    progressBar.style.width = scrollable > 0
      ? (window.scrollY / scrollable * 100) + '%'
      : '0%'
  }
}
window.addEventListener('scroll', updateHeader, { passive: true })
updateHeader()

// ─── Mobile nav ──────────────────────────────────────────────────────────────
const hamburgerBtn = document.getElementById('hamburger-btn')
const mobileMenu = document.getElementById('mobile-menu')
const mobileNavLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : []

function openMobileMenu() {
  mobileMenu.removeAttribute('hidden')
  hamburgerBtn.setAttribute('aria-expanded', 'true')
  // Swap icon to X
  hamburgerBtn.querySelector('[data-lucide="menu"]') &&
    hamburgerBtn.querySelector('[data-lucide="menu"]').setAttribute('data-lucide', 'x')
  createIcons({ icons: { X } })
  // Focus first link
  if (mobileNavLinks.length) mobileNavLinks[0].focus()
}

function closeMobileMenu() {
  mobileMenu.setAttribute('hidden', '')
  hamburgerBtn.setAttribute('aria-expanded', 'false')
  const xIcon = hamburgerBtn.querySelector('[data-lucide="x"]')
  if (xIcon) xIcon.setAttribute('data-lucide', 'menu')
  createIcons({ icons: { Menu } })
}

hamburgerBtn?.addEventListener('click', () => {
  const isOpen = hamburgerBtn.getAttribute('aria-expanded') === 'true'
  if (isOpen) {
    closeMobileMenu()
  } else {
    openMobileMenu()
  }
})

// Close on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && hamburgerBtn?.getAttribute('aria-expanded') === 'true') {
    closeMobileMenu()
    hamburgerBtn.focus()
  }
})

// Close on outside click
document.addEventListener('click', (e) => {
  if (
    mobileMenu &&
    !mobileMenu.hasAttribute('hidden') &&
    !mobileMenu.contains(e.target) &&
    !hamburgerBtn.contains(e.target)
  ) {
    closeMobileMenu()
  }
})

// Close on nav link click
mobileNavLinks.forEach((link) => {
  link.addEventListener('click', () => closeMobileMenu())
})

// ─── Keyboard trap for mobile menu ───────────────────────────────────────────
mobileMenu?.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return
  const focusable = mobileMenu.querySelectorAll('a, button, [tabindex]:not([tabindex="-1"])')
  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
})

// ─── Animations ──────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  if (!prefersReducedMotion) {
    // Hero entrance
    const heroEls = document.querySelectorAll('[data-animate="hero"]')
    if (heroEls.length) {
      // Start hidden
      heroEls.forEach((el) => {
        el.style.opacity = '0'
        el.style.transform = 'translateY(24px)'
      })
      animate(
        heroEls,
        { opacity: [0, 1], y: [24, 0] },
        {
          duration: 0.6,
          delay: stagger(0.12),
          easing: [0.25, 0, 0, 1],
        }
      )
    }

    // Scroll reveals
    const revealEls = document.querySelectorAll('[data-animate="reveal"]')
    revealEls.forEach((el) => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(32px)'
      inView(
        el,
        () => {
          animate(
            el,
            { opacity: [0, 1], y: [32, 0] },
            {
              duration: 0.5,
              easing: [0.25, 0, 0, 1],
            }
          )
        },
        { amount: 0.2 }
      )
    })

    // Hero portrait cursor halo + label parallax (fine pointer only)
    if (window.matchMedia('(pointer: fine)').matches) {
      const haloArea = document.getElementById('hero-portrait-halo-area')
      const labels = document.querySelectorAll('.hero-tech-label')
      if (haloArea) {
        const halo = document.createElement('div')
        halo.className = 'hero-cursor-halo'
        haloArea.appendChild(halo)
        haloArea.addEventListener('pointermove', (e) => {
          const rect = haloArea.getBoundingClientRect()
          halo.style.left = e.clientX - rect.left + 'px'
          halo.style.top = e.clientY - rect.top + 'px'
          halo.style.opacity = '1'
          const cx = rect.width / 2
          const cy = rect.height / 2
          const dx = (e.clientX - rect.left - cx) / cx
          const dy = (e.clientY - rect.top - cy) / cy
          labels.forEach((label, i) => {
            const strength = i === 0 ? 6 : -6
            label.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`
          })
        })
        haloArea.addEventListener('pointerleave', () => {
          halo.style.opacity = '0'
          labels.forEach((label) => {
            label.style.transform = ''
          })
        })
      }
    }
  }
})

// ─── Active nav highlighting ──────────────────────────────────────────────────
const sections = document.querySelectorAll('section[id]')
const navLinks = document.querySelectorAll('.nav-link[href^="#"]')

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id
        navLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active')
          } else {
            link.classList.remove('active')
          }
        })
      }
    })
  },
  { rootMargin: '-40% 0px -55% 0px' }
)

sections.forEach((section) => sectionObserver.observe(section))

// ─── Carousel ────────────────────────────────────────────────────────────────
const carouselTrack = document.getElementById('carousel-track')
const carouselPrev = document.getElementById('carousel-prev')
const carouselNext = document.getElementById('carousel-next')

function getCardScrollWidth() {
  const card = carouselTrack?.querySelector('.carousel-card')
  if (!card) return 300
  // gap is 1.5rem = 24px
  return card.offsetWidth + 24
}

function updateCarouselButtons() {
  if (!carouselTrack) return
  const atStart = carouselTrack.scrollLeft <= 2
  const atEnd = carouselTrack.scrollLeft + carouselTrack.clientWidth >= carouselTrack.scrollWidth - 2
  if (carouselPrev) carouselPrev.disabled = atStart
  if (carouselNext) carouselNext.disabled = atEnd
}

carouselPrev?.addEventListener('click', () => {
  const behavior = prefersReducedMotion ? 'instant' : 'smooth'
  carouselTrack.scrollBy({ left: -getCardScrollWidth(), behavior })
})

carouselNext?.addEventListener('click', () => {
  const behavior = prefersReducedMotion ? 'instant' : 'smooth'
  carouselTrack.scrollBy({ left: getCardScrollWidth(), behavior })
})

// Update prev/next button states on scroll
carouselTrack?.addEventListener('scroll', updateCarouselButtons, { passive: true })

// Arrow key navigation when the track has focus
carouselTrack?.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    carouselTrack.scrollBy({ left: getCardScrollWidth(), behavior: prefersReducedMotion ? 'instant' : 'smooth' })
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    carouselTrack.scrollBy({ left: -getCardScrollWidth(), behavior: prefersReducedMotion ? 'instant' : 'smooth' })
  }
})

// Initial button state
updateCarouselButtons()
