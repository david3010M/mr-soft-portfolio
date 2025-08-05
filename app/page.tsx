"use client"

import { useState, useEffect, useRef } from "react"
import { Search, ChevronDown, Facebook, Instagram, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ThemeSwitch } from "@/components/theme-switch"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

// Counter component for animated numbers
function AnimatedCounter({ end, duration = 2, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const countRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          gsap.to(
            { value: 0 },
            {
              value: end,
              duration: duration,
              ease: "power2.out",
              onUpdate: function () {
                setCount(Math.floor(this.targets()[0].value))
              },
            },
          )
          observer.disconnect()
        }
      },
      { threshold: 0.5 },
    )

    if (countRef.current) {
      observer.observe(countRef.current)
    }

    return () => observer.disconnect()
  }, [end, duration])

  return (
    <div ref={countRef} className="text-5xl md:text-6xl font-bold text-foreground mb-2 font-segoe">
      {count}
      <span className="text-[#50b7d0]">{suffix}</span>
    </div>
  )
}

// Gallery data
const galleryItems = [
  {
    id: 1,
    image: "/placeholder.svg?height=300&width=300&text=E-commerce",
    title: "E-commerce Platform",
    product: "Tienda Online",
  },
  {
    id: 2,
    image: "/placeholder.svg?height=300&width=300&text=Corporate",
    title: "Corporate Website",
    product: "Sitio Corporativo",
  },
  {
    id: 3,
    image: "/placeholder.svg?height=300&width=300&text=Mobile+App",
    title: "Mobile Application",
    product: "App Móvil",
  },
  {
    id: 4,
    image: "/placeholder.svg?height=300&width=300&text=Dashboard",
    title: "Analytics Dashboard",
    product: "Panel de Control",
  },
  {
    id: 5,
    image: "/placeholder.svg?height=300&width=300&text=Restaurant",
    title: "Restaurant Platform",
    product: "Plataforma Gastronómica",
  },
  {
    id: 6,
    image: "/placeholder.svg?height=300&width=300&text=Healthcare",
    title: "Healthcare System",
    product: "Sistema Médico",
  },
  {
    id: 7,
    image: "/placeholder.svg?height=300&width=300&text=Learning",
    title: "Learning Platform",
    product: "Plataforma Educativa",
  },
  {
    id: 8,
    image: "/placeholder.svg?height=300&width=300&text=Real+Estate",
    title: "Real Estate Portal",
    product: "Portal Inmobiliario",
  },
  {
    id: 9,
    image: "/placeholder.svg?height=300&width=300&text=Logistics",
    title: "Logistics System",
    product: "Sistema Logístico",
  },
]

export default function Component() {
  const [activeTab, setActiveTab] = useState("nosotros")
  const heroRef = useRef<HTMLElement>(null)
  const devicesRef = useRef<HTMLDivElement>(null)
  const aboutRef = useRef<HTMLElement>(null)
  const galleryRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Hero animations
    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current.querySelector("h1"),
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
      )
    }

    // Device mockups animation
    if (devicesRef.current) {
      gsap.fromTo(
        devicesRef.current.children,
        { opacity: 0, y: 100, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          stagger: 0.2,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: devicesRef.current,
            start: "top 80%",
            end: "bottom 20%",
          },
        },
      )
    }

    // About section animation
    if (aboutRef.current) {
      gsap.fromTo(
        aboutRef.current.querySelector("h2"),
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: aboutRef.current,
            start: "top 80%",
          },
        },
      )

      gsap.fromTo(
        aboutRef.current.querySelector("p"),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: aboutRef.current,
            start: "top 80%",
          },
        },
      )
    }

    // Gallery animation
    if (galleryRef.current && activeTab === "galeria") {
      gsap.fromTo(
        galleryRef.current.children,
        { opacity: 0, y: 50, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
        },
      )
    }
  }, [activeTab])

  const handleTabChange = (tab: string) => {
    setActiveTab(tab)

    // Animate tab transition
    if (tab === "galeria" && galleryRef.current) {
      gsap.fromTo(galleryRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" })
    }
  }

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      {/* Header */}
      <header className="bg-card border-b border-border px-6 py-4 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="font-bold text-xl text-foreground font-segoe">
            PORTAFOLIO
            <br />
            MR. SOFT
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center space-x-1 text-foreground hover:text-[#50b7d0] transition-colors font-poppins">
                <span>Servicios</span>
                <ChevronDown className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-[#242424] dark:bg-[#1a1a1a] text-white border-none">
                <DropdownMenuItem className="text-[#44ffe3] hover:bg-[#2e2e2e] dark:hover:bg-[#333] font-poppins">
                  Desarrollo a medida
                </DropdownMenuItem>
                <DropdownMenuItem className="hover:bg-[#2e2e2e] dark:hover:bg-[#333] font-poppins">
                  Páginas web
                </DropdownMenuItem>
                <DropdownMenuItem className="hover:bg-[#2e2e2e] dark:hover:bg-[#333] font-poppins">
                  E-commerce
                </DropdownMenuItem>
                <DropdownMenuItem className="hover:bg-[#2e2e2e] dark:hover:bg-[#333] font-poppins">
                  Otros
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <a href="#" className="text-foreground hover:text-[#50b7d0] transition-colors font-poppins">
              Productos
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            <Search className="w-5 h-5 text-foreground hover:text-[#50b7d0] transition-colors cursor-pointer" />
            <ThemeSwitch />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="text-foreground hover:text-[#50b7d0] transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section ref={heroRef} className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-foreground text-center mb-8 md:mb-16 leading-tight font-segoe px-4">
            Impulsa tus negocios con
            <br />
            soluciones digitales innovadoras
          </h1>

          {/* Device Mockups */}
          <div ref={devicesRef} className="relative flex justify-center items-center mb-8 md:mb-16 px-4">
            <div className="flex max-w-4xl gap-0 overflow-x-auto md:overflow-visible">
              {/* Image 1 */}
              <div className="relative hover:scale-105 transition-transform duration-300 flex-shrink-0">
                <img
                  src="/placeholder.svg?height=400&width=300&text=Project+1"
                  alt="Project 1"
                  className="w-48 h-60 md:w-64 md:h-80 object-cover rounded-lg shadow-lg"
                />
              </div>

              {/* Image 2 - Offset down */}
              <div className="relative hover:scale-105 transition-transform duration-300 mt-2 md:mt-4 ml-[-15px] md:ml-[-20px] flex-shrink-0">
                <img
                  src="/placeholder.svg?height=400&width=300&text=Project+2"
                  alt="Project 2"
                  className="w-48 h-60 md:w-64 md:h-80 object-cover rounded-lg shadow-lg"
                />
              </div>

              {/* Image 3 */}
              <div className="relative hover:scale-105 transition-transform duration-300 px-[0] mx-[-15px] md:mx-[-20px] flex-shrink-0">
                <img
                  src="/placeholder.svg?height=400&width=300&text=Project+3"
                  alt="Project 3"
                  className="w-48 h-60 md:w-64 md:h-80 object-cover rounded-lg shadow-lg"
                />
              </div>

              {/* Image 4 - Offset down */}
              <div className="relative hover:scale-105 transition-transform duration-300 mt-2 md:mt-4 ml-[-15px] md:ml-[-20px] flex-shrink-0">
                <img
                  src="/placeholder.svg?height=400&width=300&text=Project+4"
                  alt="Project 4"
                  className="w-48 h-60 md:w-64 md:h-80 object-cover rounded-lg shadow-lg"
                />
              </div>

              {/* Image 5 */}
              <div className="relative hover:scale-105 transition-transform duration-300 ml-[-15px] md:ml-[-20px] flex-shrink-0">
                <img
                  src="/placeholder.svg?height=400&width=300&text=Project+5"
                  alt="Project 5"
                  className="w-48 h-60 md:w-64 md:h-80 object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>

          <div className="text-center mb-8 px-4">
            <p className="text-muted-foreground text-base md:text-lg mb-6 max-w-2xl mx-auto font-poppins">
              Desarrollamos software a medida y productos tecnológicos para empresas de todos los tamaños.
            </p>
            <Button className="bg-[#50b7d0] hover:bg-[#44ffe3] text-white px-6 md:px-8 py-2 md:py-3 rounded-full transition-all duration-300 hover:scale-105 font-poppins text-sm md:text-base">
              Contáctanos
            </Button>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <div className="flex justify-center mb-8 md:mb-16 px-4">
        <div className="flex bg-card border border-border rounded-full p-1 shadow-sm w-full max-w-xs md:w-auto">
          <button
            onClick={() => handleTabChange("nosotros")}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 font-poppins ${
              activeTab === "nosotros" ? "bg-foreground text-background" : "text-foreground hover:bg-muted"
            }`}
          >
            Nosotros
          </button>
          <button
            onClick={() => handleTabChange("galeria")}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 font-poppins ${
              activeTab === "galeria" ? "bg-foreground text-background" : "text-foreground hover:bg-muted"
            }`}
          >
            Galería
          </button>
        </div>
      </div>

      {/* Content based on active tab */}
      {activeTab === "nosotros" ? (
        /* About Section */
        <section ref={aboutRef} className="px-6 py-16">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6 md:mb-8 font-segoe px-4">
              ¿QUIÉNES SOMOS?
            </h2>

            <p className="text-muted-foreground text-base md:text-lg mb-12 md:mb-16 max-w-4xl mx-auto text-center leading-relaxed font-poppins px-4">
              Mr. Soft es una empresa peruana con más de 20 años de experiencia en el desarrollo de software y
              soluciones tecnológicas a medida. Nos hemos propuesto acompañar a empresas de diferentes sectores en su
              transformación digital, brindando herramientas innovadoras que potencien sus objetivos y los orienten
              hacia el éxito. Mr. Soft, empresa peruana con más de 20 años de experiencia en el desarrollo de software y
              soluciones tecnológicas a medida.
            </p>

            {/* Statistics with animated counters */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto px-4">
              <div className="text-center">
                <AnimatedCounter end={300} suffix="+" />
                <div className="text-[#50b7d0] font-medium font-poppins text-sm md:text-base">
                  Proyectos Completados
                </div>
                <div className="w-px h-8 md:h-16 bg-border mx-auto mt-2 md:mt-4"></div>
              </div>

              <div className="text-center">
                <AnimatedCounter end={150} suffix="+" />
                <div className="text-[#50b7d0] font-medium font-poppins text-sm md:text-base">Clientes Satisfechos</div>
                <div className="w-px h-8 md:h-16 bg-border mx-auto mt-2 md:mt-4"></div>
              </div>

              <div className="text-center">
                <AnimatedCounter end={20} suffix="+" />
                <div className="text-[#50b7d0] font-medium font-poppins text-sm md:text-base">Años de Experiencia</div>
                <div className="w-px h-8 md:h-16 bg-border mx-auto mt-2 md:mt-4"></div>
              </div>

              <div className="text-center">
                <AnimatedCounter end={15} suffix="+" />
                <div className="text-[#50b7d0] font-medium font-poppins text-sm md:text-base">Rubros Atendidos</div>
                <div className="w-px h-8 md:h-16 bg-border mx-auto mt-2 md:mt-4"></div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        /* Gallery Section */
        <section className="px-6 py-16">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center font-segoe">
              Nuestros Proyectos
            </h2>

            <div ref={galleryRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 px-4">
              {galleryItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-card border border-border rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold text-foreground text-lg font-segoe">{item.title}</h3>
                      <p className="text-muted-foreground text-sm font-poppins">{item.product}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-card border-t border-border px-6 py-12 mt-16 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8 px-4">
            <div>
              <div className="font-bold text-xl text-foreground mb-4 font-segoe">
                PORTAFOLIO
                <br />
                MR. SOFT
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4 font-segoe">Nuestras redes sociales</h3>
              <div className="flex space-x-4">
                <Facebook className="w-6 h-6 text-foreground hover:text-[#50b7d0] transition-colors cursor-pointer" />
                <Instagram className="w-6 h-6 text-foreground hover:text-[#50b7d0] transition-colors cursor-pointer" />
                <Youtube className="w-6 h-6 text-foreground hover:text-[#50b7d0] transition-colors cursor-pointer" />
                <div className="w-6 h-6 bg-foreground hover:bg-[#50b7d0] transition-colors cursor-pointer rounded"></div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4 font-segoe">Contacto</h3>
              <p className="text-muted-foreground hover:text-[#50b7d0] transition-colors cursor-pointer font-poppins">
                martin.ampuero@garzasoft.com
              </p>
            </div>
          </div>

          <div className="border-t border-border pt-8">
            <div className="flex flex-wrap items-center justify-between text-foreground">
              <div className="text-center md:text-left text-lg md:text-2xl font-bold mb-4 md:mb-0 font-segoe px-4">
                DISEÑO DE PORTALES WEB ❄️ OPTIMIZACIÓN DE
              </div>
            </div>
            <div className="text-center text-sm text-muted-foreground mt-4 font-poppins">
              Mr. Soft ©2025 All rights reserved
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
