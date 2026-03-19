import { motion } from "framer-motion";

export default function Universe() {
  return (
    <div className="min-h-screen py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl text-center text-divine-gold mb-8 sm:mb-12 text-shadow-gold">
          O Universo
        </h1>

        <div className="prose prose-invert prose-base sm:prose-lg max-w-none font-lato text-pearl-white/80 leading-relaxed space-y-6 sm:space-y-8">
          <blockquote className="border-l-4 border-divine-gold pl-4 sm:pl-6 italic font-fell text-xl sm:text-2xl text-turquoise mb-8 sm:mb-12">
            "O mundo de Entre Dois Mundos é o mesmo que Percy Jackson um dia
            salvou — mas o tempo passou, novas ameaças surgiram e uma nova
            geração de semideuses precisa provar seu valor. Os deuses ainda
            observam. O Olimpo ainda existe. E entre o mundo dos mortais e o
            mundo divino, há sempre uma linha tênue esperando para ser cruzada."
          </blockquote>

          <section className="bg-deep-ocean/50 border border-turquoise/20 p-6 sm:p-8 rounded-lg hover:border-turquoise/50 transition-colors">
            <h2 className="text-2xl sm:text-3xl font-cinzel text-pearl-white mb-3 sm:mb-4">
              O Acampamento Meio-Sangue
            </h2>
            <p>
              O refúgio seguro para os semideuses gregos continua de pé em Long
              Island. Com novas cabanas, novos instrutores e desafios inéditos,
              o acampamento é o coração pulsante da nossa história. Aqui, você
              treinará, fará aliados e descobrirá seu verdadeiro potencial antes
              de partir em missões que definirão o destino do mundo.
            </p>
          </section>

          <section className="bg-deep-ocean/50 border border-mythic-olive/20 p-6 sm:p-8 rounded-lg hover:border-mythic-olive/50 transition-colors">
            <h2 className="text-2xl sm:text-3xl font-cinzel text-pearl-white mb-3 sm:mb-4">
              O Mundo Nórdico
            </h2>
            <p>
              As fronteiras entre os panteões estão mais finas do que nunca. A
              presença de herdeiros de deuses nórdicos, como os filhos de Loki,
              prova que as antigas profecias não se limitam mais a um único
              domínio. A magia rúnica e a força dos Aesir e Vanir agora caminham
              lado a lado com o bronze celestial.
            </p>
          </section>

          <section className="bg-deep-ocean/50 border border-divine-gold/20 p-6 sm:p-8 rounded-lg hover:border-divine-gold/50 transition-colors">
            <h2 className="text-2xl sm:text-3xl font-cinzel text-pearl-white mb-3 sm:mb-4">
              As Lendas
            </h2>
            <p>
              Eles vieram antes de você. Eles abriram o caminho. As Lendas são
              heróis que já escreveram suas sagas e agora observam — e às vezes
              intervêm — na jornada da nova geração. Conhecer suas histórias é
              fundamental para entender o mundo em que você está prestes a
              entrar.
            </p>
            <div className="mt-6">
              <a
                href="/npcs"
                className="inline-flex items-center text-divine-gold hover:text-heroic-flame font-cinzel uppercase tracking-wider transition-colors"
              >
                Conheça as Lendas <span className="ml-2">→</span>
              </a>
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
