import { FileSearch, Pencil, Layers, CheckCircle } from "lucide-react"

const steps = [
  {
    id: 1,
    icon: FileSearch,
    title: "Research & References",
    description: "Every project begins with thorough anatomical research. I study clinical photographs, medical literature, and consult with dental professionals to ensure accuracy.",
  },
  {
    id: 2,
    icon: Pencil,
    title: "Concept Sketches",
    description: "Initial sketches explore composition, perspective, and visual hierarchy. Multiple concepts are developed and refined based on client feedback.",
  },
  {
    id: 3,
    icon: Layers,
    title: "Digital Rendering",
    description: "Using professional illustration software, I develop detailed digital artwork with precise anatomical structures, realistic lighting, and publication-ready resolution.",
  },
  {
    id: 4,
    icon: CheckCircle,
    title: "Review & Delivery",
    description: "Final illustrations undergo rigorous review for anatomical accuracy before delivery in multiple formats optimized for print and digital use.",
  },
]

export function Process() {
  return (
    <section id="process" className="py-24 lg:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <p className="text-primary text-sm tracking-widest uppercase mb-3">Workflow</p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
            The Creative Process
          </h2>
          <p className="text-muted-foreground">
            A structured approach to creating scientifically accurate medical illustrations 
            that meet the highest standards of dental education.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div 
                key={step.id}
                className="relative group"
              >
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-1/2 w-full h-px bg-border" />
                )}
                
                <div className="relative bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors">
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-secondary border border-border mb-6 mx-auto group-hover:border-primary/50 transition-colors">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  
                  <div className="text-center">
                    <span className="text-primary text-xs tracking-wider uppercase mb-2 block">
                      Step {step.id}
                    </span>
                    <h3 className="text-foreground font-medium text-lg mb-3">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
