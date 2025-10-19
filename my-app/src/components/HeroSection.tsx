import Image from "next/image";
export default function HeroSection() {
    return (
        <section id="hero" className="bg-gray-900 text-gray-800 min-h-screen flex items-center justify-center text-center p-8 overflow-hidden relative">          
            <div>
            </div>
            <div className="relative max-w-4xl mx-auto">
                <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 text-white">AIDO</h1>
                <p className="text-xl md:text-2xl mb-10 text-gray-300">Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
                <button className="bg-blue-600 text-white p-5 rounded-2xl text-lg font-semibold shadow-lg hover:bg-blue-700 transition duration-300">Pruebalo Gratis</button>
                <div className="flex justify-center p-2">
                    <Image 
                    src="/images/wa.png" // Ilustración del problema
                    alt=""
                    width={500}
                    height={350}
                    className="rounded-lg shadow-xl border border-gray-700"
                    />
          </div>
            </div>

            
        </section>
    );
}