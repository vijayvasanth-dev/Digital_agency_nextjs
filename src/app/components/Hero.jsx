
export default function Hero (){

    return(
    
    <section className="relative flex min-h-screen flex-col justify-center px-6 pt-20 max-w-7xl mx-auto">
      
      <div className="max-w-4xl">
        <h2 className="text-4xl font-bold tracking-widest text-purple-500 uppercase block mb-4">
          Digital Agency
        </h2>

        
        <h1 className="text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl bg-gradient from-white to-neutral-400 bg-clip-text  leading-none">
          Your brand, digitally amplified.
        </h1>

        <p className="mt-6 text-lg text-neutral-400 max-w-xl sm:text-xl leading-relaxed">
          A minimalist studio blending high-end aesthetic design with bleeding-edge web architecture. 
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a href="#contact" className="rounded-full border bg-white px-6 py-3 text-sm font-semibold text-black hover:bg-neutral-900 hover:text-white transition-all">
            Get Started
          </a>
          <a href="#portfolio" className="rounded-full border border-neutral-800 px-6 py-3 text-sm font-semibold  hover:bg-neutral-900  hover:text-white transition-all">
           View Projects &rarr;
          </a>
        </div>

      </div>
    </section>
    )
}