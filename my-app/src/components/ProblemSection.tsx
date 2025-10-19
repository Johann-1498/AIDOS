
import Image from 'next/image';
export default function ProblemSection() {
  return (
    <section id="problema" className="bg-gray-800 text-gray-300 py-20 px-8">
      <div className="container mx-auto max-w-6xl text-center">
        <h2 className="text-4xl font-extrabold text-blue-400 mb-12">
          El Desafío de la Digitalización en Pequeñas Empresas
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <h3 className="text-2xl font-semibold text-white mb-4">Procesos Ineficientes y Manuales</h3>
            <p className="text-lg mb-6">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus sequi, fuga, eos sint accusamus quod distinctio tempora perferendis ex esse dolores! Dicta laboriosam, quia eligendi nostrum accusamus adipisci nesciunt voluptatum.
            </p>
            <ul className="list-disc list-inside space-y-2 text-lg text-gray-400">
              <li>Lorem ipsum dolor sit amet consectetur adipisicing elit.</li>
              <li>Lorem ipsum dolor sit amet consectetur adipisicing elit..</li>
              <li>Lorem ipsum dolor sit amet consectetur adipisicing elit.</li>
              <li>Lorem ipsum dolor sit amet consectetur adipisicing elit.</li>
            </ul>
          </div>
          <div className="flex justify-center">
            <Image 
              src=""
              alt=""
              width={500}
              height={350}
              className="rounded-lg shadow-xl border border-gray-700"
            />
          </div>
        </div>
      </div>
    </section>
  );
}