"use client"

import Image from "next/image"
import { useState } from "react"
import { X } from "lucide-react"

const artworks = [
  {
    id: 1,
    src: "/images/gallery-1.jpg",
    title: "Dental Implant Anatomy",
    category: "Implantology",
  },
  {
    id: 2,
    src: "/images/gallery-2.jpg",
    title: "Jaw & Teeth Structure",
    category: "Anatomy",
  },
  {
    id: 3,
    src: "/images/gallery-3.jpg",
    title: "Orthodontic Systems",
    category: "Orthodontics",
  },
  {
    id: 4,
    src: "/images/gallery-4.jpg",
    title: "Periodontal Disease Stages",
    category: "Periodontics",
  },
  {
    id: 5,
    src: "/images/gallery-5.jpg",
    title: "Root Canal Treatment",
    category: "Endodontics",
  },
  {
    id: 6,
    src: "/images/gallery-6.jpg",
    title: "Dental Arch Overview",
    category: "Anatomy",
  },
]

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<typeof artworks[0] | null>(null)

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <p className="text-primary text-sm tracking-widest uppercase mb-3">Portfolio</p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">Selected Work</h2>
          <p className="text-muted-foreground max-w-2xl">
            A curated collection of dental illustrations created for medical textbooks, 
            clinical presentations, and educational materials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {artworks.map((artwork) => (
            <button
              key={artwork.id}
              onClick={() => setSelectedImage(artwork)}
              className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-card border border-border hover:border-primary/50 transition-all duration-300"
            >
              <Image
                src={artwork.src}
                alt={artwork.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-primary text-xs tracking-wider uppercase mb-1">{artwork.category}</p>
                <h3 className="text-foreground font-medium">{artwork.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 p-2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="relative max-w-5xl w-full aspect-[4/3]">
            <Image
              src={selectedImage.src}
              alt={selectedImage.title}
              fill
              className="object-contain"
            />
          </div>
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center">
            <p className="text-primary text-sm tracking-wider uppercase mb-1">{selectedImage.category}</p>
            <h3 className="text-foreground text-xl font-serif">{selectedImage.title}</h3>
          </div>
        </div>
      )}
    </section>
  )
}
