
const SERVICES = [
    { id: "01", title: "Brand Identity", desc: "Crafting memorable visual systems, logos, and brand guidelines that resonate." },
    { id: "02", title: "UI/UX Architecture", desc: "Designing seamless human-computer interfaces focused entirely on conversion." },
    { id: "03", title: "Web Development", desc: "Building blazing-fast, SEO-optimized web applications with absolute precision." },
    { id: "04", title: "Digital Marketing", desc: "Practice of promoting products, services, or brands using the internet and digital channels like websites, social media, search engines, email, and mobile apps.." },

  ];
  
  export default function Services() {
    return (
      <section id="services" className="py-24 px-6 max-w-7xl mx-auto border-t border-neutral-900">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl font-bold tracking-widest text-purple-500 uppercase mb-8">Services</h2>
          <p className="text-neutral-400 max-w-md">We don't do everything. We just do these exceptionally well to move your business forward.</p>

          </div>
        </div>
  
        <div className="grid gap-6 md:grid-cols-3">
          {SERVICES.map((service) => (
            <div key={service.id} className="group border border-neutral-900 bg-neutral-900 p-8 rounded-2xl transition-all duration-300 hover:border-neutral-800 hover:bg-neutral-900/50">
              <span className="text-xs font-mono text-neutral-600 block mb-6 group-hover:text-purple-400 transition-colors">{service.id}</span>
              <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
              <p className="text-sm text-neutral-500 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }
 