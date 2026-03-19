import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Anchor, Scroll, Star } from "lucide-react";

export default function Home() {
  return (
    <div className="relative w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Particles */}
        <div className="particles">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 4 + 2}px`,
                height: `${Math.random() * 4 + 2}px`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${Math.random() * 10 + 5}s`,
              }}
            />
          ))}
        </div>

        {/* Waves */}
        <div className="ocean">
          <div className="wave"></div>
          <div className="wave"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 mt-[-10vh]">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-pearl-white to-divine-gold mb-4 sm:mb-6 text-shadow-gold"
          >
            Entre Dois Mundos
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl md:text-2xl font-cinzel text-turquoise mb-6 sm:mb-8"
          >
            Um RPG de fãs no universo de Percy Jackson
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-lg md:text-xl font-lato text-pearl-white/90 max-w-2xl mx-auto mb-10 sm:mb-12 leading-relaxed"
          >
            Você está prestes a cruzar a linha entre o mundo mortal e o divino.
            Aqui, filhos dos deuses escrevem suas histórias — uma mensagem de
            cada vez.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full px-4 sm:px-0"
          >
            <Link
              to="/participar"
              className="w-full sm:w-auto text-center px-8 py-4 bg-gradient-to-r from-divine-gold to-heroic-flame text-deep-ocean font-cinzel font-bold uppercase tracking-wider rounded-sm hover:scale-105 transition-transform shadow-[0_0_20px_rgba(245,200,66,0.4)]"
            >
              Comece sua aventura
            </Link>
            <Link
              to="/universo"
              className="w-full sm:w-auto text-center px-8 py-4 border border-divine-gold/50 text-divine-gold font-cinzel font-bold uppercase tracking-wider rounded-sm hover:bg-divine-gold/10 hover:border-divine-gold transition-all"
            >
              Conheça o universo
            </Link>
          </motion.div>
        </div>
      </section>

      {/* What is it Section */}
      <section className="py-16 md:py-24 bg-deep-ocean relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl text-center text-divine-gold mb-12 md:mb-16"
          >
            O que é Entre Dois Mundos?
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Anchor className="w-12 h-12 text-turquoise mb-6" />,
                title: "RPG por mensagens",
                desc: "Aventura acontece no WhatsApp, uma ação de cada vez.",
              },
              {
                icon: <Scroll className="w-12 h-12 text-divine-gold mb-6" />,
                title: "Narrativa colaborativa",
                desc: "Você escreve a história junto com os mestres e outros jogadores.",
              },
              {
                icon: <Star className="w-12 h-12 text-heroic-flame mb-6" />,
                title: "Universo expandido",
                desc: "Personagens originais convivem com lendas do mundo de Riordan.",
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-deep-ocean/50 border border-divine-gold/20 p-8 rounded-lg hover:border-divine-gold/50 transition-colors group"
              >
                <div className="group-hover:scale-110 transition-transform duration-300 origin-left">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-cinzel text-pearl-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-pearl-white/70 font-lato leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-deep-ocean to-[#0A1628]/80 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl text-center text-divine-gold mb-12 md:mb-16"
          >
            Como tudo começou
          </motion.h2>

          <div className="relative border-l-2 border-divine-gold/30 ml-4 md:ml-[50%] space-y-12">
            {[
              {
                year: "2023",
                title: "As primeiras lendas",
                desc: "O grupo original de heróis escreve sua história.",
              },
              {
                year: "Anos depois",
                title: "Uma nova geração",
                desc: "Chega ao Acampamento Meio-Sangue.",
              },
              {
                year: "Agora",
                title: "Entre Dois Mundos",
                desc: "Abre suas portas. Sua história começa aqui.",
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="relative pl-8 md:pl-0"
              >
                <div className="absolute -left-[9px] md:-left-[9px] top-1 w-4 h-4 rounded-full bg-divine-gold shadow-[0_0_10px_rgba(245,200,66,0.8)]" />
                <div className="md:w-[calc(100%-3rem)] md:pr-12 md:text-right md:absolute md:right-full md:top-0">
                  <span className="font-cinzel text-turquoise font-bold text-lg">
                    {item.year}
                  </span>
                  <h3 className="text-xl font-cinzel text-pearl-white mt-2 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-pearl-white/70 font-lato">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer Banner */}
      <section className="py-12 bg-divine-gold/10 border-y border-turquoise/30 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-lato text-sm md:text-base text-pearl-white/80 leading-relaxed italic">
            Este é um projeto de fãs sem fins lucrativos. Os personagens
            originais da saga Percy Jackson são propriedade intelectual de Rick
            Riordan e Disney. Todos os direitos reservados aos seus respectivos
            criadores. Os personagens originais deste universo pertencem aos
            seus criadores dentro da comunidade Meio-Sangue Alerta Brasil.
          </p>
        </div>
      </section>
    </div>
  );
}
