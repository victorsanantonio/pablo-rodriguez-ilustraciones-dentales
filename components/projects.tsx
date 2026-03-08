import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "Clinical Orthodontics Textbook",
    client: "Dental Education Press",
    year: "2025",
    description: "Complete illustration package for a comprehensive orthodontics textbook, including 120+ detailed anatomical drawings, treatment progression diagrams, and procedural illustrations.",
    image: "/images/gallery-3.jpg",
    tags: ["Textbook", "Orthodontics", "120+ Illustrations"],
  },
  {
    id: 2,
    title: "Implant Surgery Atlas",
    client: "International Dental Institute",
    year: "2024",
    description: "Surgical atlas featuring step-by-step implant placement procedures with detailed cross-sectional views and bone integration visualizations.",
    image: "/images/gallery-1.jpg",
    tags: ["Atlas", "Implantology", "Surgical Procedures"],
  },
  {
    id: 3,
    title: "Patient Education Series",
    client: "SmileCare Dental Group",
    year: "2024",
    description: "Patient-friendly illustration series explaining common dental procedures, designed to improve patient understanding and reduce treatment anxiety.",
    image: "/images/gallery-5.jpg",
    tags: ["Patient Education", "Clinical Practice", "Digital"],
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <p className="text-primary text-sm tracking-widest uppercase mb-3">Projects</p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl">
            Long-term collaborations with dental publishers, educational institutions, 
            and clinical practices.
          </p>
        </div>

        <div className="space-y-16 lg:space-y-24">
          {projects.map((project, index) => (
            <article 
              key={project.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={`relative aspect-[4/3] rounded-lg overflow-hidden bg-card border border-border ${
                index % 2 === 1 ? 'lg:order-2' : ''
              }`}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>
              
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-primary text-sm">{project.client}</span>
                  <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                  <span className="text-muted-foreground text-sm">{project.year}</span>
                </div>
                
                <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-4 group cursor-pointer inline-flex items-center gap-2">
                  {project.title}
                  <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-3 py-1 text-xs text-muted-foreground bg-secondary rounded-full border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
