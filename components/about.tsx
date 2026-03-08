import Image from "next/image"

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "500+", label: "Illustrations" },
  { value: "40+", label: "Publications" },
  { value: "25+", label: "Countries" },
]

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden bg-card border border-border">
              <Image
                src="/images/artist-portrait.jpg"
                alt="Pablo Rodríguez in his studio"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-primary/30 rounded-lg -z-10" />
          </div>

          {/* Content */}
          <div>
            <p className="text-primary text-sm tracking-widest uppercase mb-3">About</p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
              Pablo Rodríguez
            </h2>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed mb-10">
              <p>
                I&apos;m a certified medical illustrator specializing in dental and oral anatomy. 
                With over 15 years of experience, I&apos;ve collaborated with dental schools, 
                medical publishers, and clinical practices worldwide.
              </p>
              <p>
                My work combines rigorous anatomical accuracy with visual clarity, making complex 
                dental concepts accessible to both professionals and patients. Every illustration 
                is created through close collaboration with dental experts to ensure scientific precision.
              </p>
              <p>
                Based in Barcelona, I work with clients globally, providing illustrations for 
                textbooks, patient education materials, surgical atlases, and digital learning platforms.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center md:text-left">
                  <div className="text-3xl font-serif text-primary mb-1">{stat.value}</div>
                  <div className="text-muted-foreground text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
