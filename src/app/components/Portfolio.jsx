import Image from "next/image";

const PROJECTS = [
    { title: "Krypton Web3 Platform", category: "Development", color: "from-blue-600 to-indigo-900",imageSrc: "/Krypton.webp" },
    { title: "Veloce eCommerce Store", category: "UI/UX Design", color: "from-emerald-600 to-teal-900" ,imageSrc:"/ecommerce-1.webp" },
    { title: "Solstice Studio Rebrand", category: "Branding", color: "from-pink-600 to-purple-900",imageSrc:"/branding-agency.webp" },
    { title: "SEO optimization Techniques", category: "Digital Marketing", color: "from-pink-600 to-purple-900",imageSrc:"/dm.jpeg" }

  ];
  
  export default function Portfolio() {
    return (
      <section id="portfolio" className="py-24 px-6 max-w-7xl mx-auto border-t border-neutral-900">

        <div className="mb-11">
          <h2 className="text-4xl font-bold tracking-widest text-purple-500 uppercase mb-2">Portfolio</h2>
        </div>
  
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <div key={idx} className="group cursor-pointer ">

              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900">
                <Image
                  src={project.imageSrc}
                  alt={project.title}
                  fill
                  sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              
              <div className="mt-4 flex items-center justify-between px-2">
                <h3 className="font-semibold text-neutral-400 group-hover:text-black transition-colors">
                  {project.title}
                </h3>
                <span className="text-xs text-neutral-500 bg-neutral-900 px-2.5 py-1 rounded-full border border-neutral-800">
                  {project.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }