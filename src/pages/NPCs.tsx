import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Droplets, Flame, Wind, Mountain, Anchor } from "lucide-react";
import ScratchCard from "../components/ScratchCard";

// Mock data for NPCs
const npcs = [
  {
    id: "marina",
    name: "Marina",
    epithet: "A Indomável, Guardiã das Marés",
    divineParent: "Filha de Poseidon",
    currentRole: "Deusa Menor",
    appearance:
      "Cabelos longos e azuis como o oceano profundo, olhos azuis vivos que parecem guardar tempestades. Presença imponente. Cada movimento tem a firmeza de quem nunca recuou de uma batalha.",
    personality:
      "Espírito de guerreira indomável. Justa até quando a justiça dói. Leal ao extremo — a quem conquista sua lealdade, Marina carregaria o peso do mundo. Não é fácil de abalar e raramente demonstra fraqueza em público.",
    skills:
      "Controle avançado sobre água e correntes oceânicas; combate corpo a corpo e com tridente; resistência sobre-humana; capacidade de respirar debaixo d'água; percepção de perigo em ambientes aquáticos.",
    relations: [
      "Irmã de Konrad e Raí (todas filhas de Poseidon)",
      "Mãe adotiva legal de Nalu",
      "Mentora e treinadora de Konrad, Raí e Nalu",
    ],
    history:
      "Marina foi uma das primeiras filhas de Poseidon a se destacar na geração que sucedeu Percy Jackson. Sua lealdade, sua força e seus feitos em defesa tanto dos mortais quanto dos semideuses foram reconhecidos pelo próprio Olimpo, que lhe concedeu o título de deusa menor — uma honra raríssima para uma semideusa.",
    curiosities:
      "Nunca foi vista perdendo a compostura em batalha. Diz-se que o oceano responde ao seu humor — em dias agitados, o mar fica mais bravo perto dela.",
    quote: '"A maré não pede permissão para subir."',
    icon: <Droplets className="w-8 h-8" />,
    image: "https://picsum.photos/seed/marina/800/800",
  },
  {
    id: "konrad",
    name: "Konrad",
    epithet: "A Chama Selvagem",
    divineParent: "Filha de Poseidon",
    currentRole: "Sem cargo fixo — viajante do mundo",
    appearance:
      "Ruiva de cabelão imenso, olhos verdes intensos. Tem uma energia que enche qualquer ambiente. Roupas práticas para viagem, sempre com algum detalhe improvisado e criativo.",
    personality:
      "Expansiva, irreverente e calorosa. Ao contrário da seriedade de Marina, Konrad carrega leveza — mas quando o momento exige, a treinadora que foi formada pela melhor aparece sem hesitar.",
    skills:
      "Combate treinado por Marina; bom controle sobre água; habilidades de navegação e orientação em mar aberto; adaptabilidade excepcional em qualquer terreno ou situação.",
    relations: [
      "Irmã de Marina e Raí",
      "Casada com Léo Valdez (filho de Hefesto)",
      "Treinada por Marina",
    ],
    history:
      "Konrad cresceu à sombra da irmã mais velha, mas nunca com ressentimento — Marina foi sua maior inspiração. Depois dos eventos que definiram sua geração, ela e Léo Valdez se encontraram em uma de suas aventuras e nunca mais se separaram. Hoje viajam o mundo juntos, sem endereço fixo, deixando um rastro de histórias por onde passam.",
    curiosities:
      "É famosa por resolver crises sérias com uma piada na hora errada. Léo diz que é o maior talento dela. Ela concorda.",
    quote: '"Se não tem graça, não vale a pena salvar."',
    icon: <Flame className="w-8 h-8" />,
    image: "https://picsum.photos/seed/konrad/800/800",
  },
  {
    id: "rai",
    name: "Raí",
    epithet: "A Caçula das Marés",
    divineParent: "Filha de Poseidon",
    currentRole: "Sem cargo fixo",
    appearance:
      "Cabelos compridos cor de mel, soltos e volumosos. Tem um sorriso fácil e olhos que sempre parecem estar calculando algo discretamente.",
    personality:
      "Equilibrada entre a seriedade de Marina e a leveza de Konrad. Raí absorveu o melhor das duas irmãs. É determinada, afetiva e tem um senso de humor mais sutil e irônico.",
    skills:
      "Combate treinado pelas duas irmãs mais velhas (técnica refinada de duas fontes diferentes); controle aquático; intuição aguçada em situações de perigo.",
    relations: [
      "Irmã de Marina e Konrad",
      "Casada com Maverick (filho de Loki)",
      "Treinada por Marina e Konrad",
    ],
    history:
      "Raí foi a última das três irmãs a completar seu treinamento, mas isso significa que ela foi treinada pelas duas melhores. Sua relação com Maverick começou como uma amizade profunda dentro do grupo e cresceu naturalmente ao longo dos anos. Os dois formam um dos casais mais improváveis e mais sólidos do grupo — filha de Poseidon e filho de Loki.",
    curiosities:
      "Adora uma boa discussão filosófica sobre mitologia comparada, especialmente entre a grega e a nórdica. Maverick diz que ela o ensinou mais sobre Loki do que o próprio pai.",
    quote: '"A água mais perigosa é aquela que parece calma."',
    icon: <Wind className="w-8 h-8" />,
    image: "https://picsum.photos/seed/rai/800/800",
  },
  {
    id: "maverick",
    name: "Maverick",
    epithet: "O Nordestino do Ragnarok",
    divineParent: "Filho de Loki",
    currentRole: "Sem cargo formal — aventureiro independente",
    appearance:
      "Brasileiro, nordestino, carrega a estética e o jeito do sertão com orgulho. Sempre com uma garrafa de Cajuína por perto. Tem um guaxinim de estimação nordestino que o acompanha para todo lugar.",
    personality:
      "Descontraído, leal, divertido e com uma sabedoria prática que vem de quem cresceu sabendo que o mundo pode ser difícil mas não precisa ser levado a sério o tempo todo. Melhor amigo das três irmãs — cada uma por uma razão diferente.",
    skills:
      "Herança de Loki — astúcia acima da média, facilidade com disfarces e estratégias enganosas; resistência fora do comum; carisma natural que faz pessoas (e criaturas) baixarem a guarda.",
    relations: [
      "Melhor amigo de Marina, Konrad e Raí",
      "Casado com Raí",
      "Guaxinim nordestino (sem nome oficial, cada um chama de um jeito)",
    ],
    history:
      "Maverick chegou ao grupo vindo do Nordeste do Brasil, filho de Loki em um universo onde as mitologias coexistem. Foi recebido pelas irmãs com desconfiança inicial — filho de Loki não inspira confiança automática — mas ele conquistou os três lugares de melhor amigo com tempo, lealdade e muita Cajuína compartilhada. Casou com Raí depois de anos como o amigo que claramente estava apaixonado e fingia que não estava.",
    curiosities:
      "O guaxinim tem mais seguidores nas redes sociais do que Maverick. Ele acha isso justo.",
    quote: '"Se a vida te der limões, faça uma caipirinha e chame os amigos."',
    icon: <Mountain className="w-8 h-8" />,
    image: "https://picsum.photos/seed/maverick/800/800",
  },
  {
    id: "nalu",
    name: "Nalu",
    epithet: "Voz das Ondas, Sussurro dos Dragões",
    divineParent: "Filha de Poseidon (adotada legalmente por Marina)",
    currentRole: "Sem cargo formal",
    appearance:
      "Longos cabelos loiros com mechas azuis nas pontas, sempre adornados com conchas do mar entrelaçadas. Tem um olhar vivo e curioso. Sorri fácil, fala mais fácil ainda.",
    personality:
      "Tagarela, alegre, entusiasmada com tudo que tem a ver com o mar e com criaturas mágicas. Não é ingênua — foi treinada pelas melhores — mas carrega uma leveza genuína que é difícil de abalar.",
    skills:
      "Forte ligação com o mar, herdada de Poseidon; afinidade com dragões (capacidade rara de se comunicar e criar vínculos com dragões aquáticos e terrestres); combate treinado pelas irmãs originais; percepção aguçada de criaturas mágicas.",
    relations: [
      "Adotada legalmente por Marina (mãe adotiva)",
      "Irmã adotiva de Konrad e Raí",
      "Casada com Thaxter (filho de Hefesto)",
      "Treinada pelas quatro irmãs originais",
    ],
    history:
      "Nalu chegou ao grupo mais jovem, mas foi integrada naturalmente à família que Marina, Konrad e Raí haviam construído. Marina a adotou formalmente, e as irmãs a treinaram com o cuidado de quem sabe que a próxima geração precisa estar preparada para um mundo que nunca para de mudar. Seu casamento com Thaxter, filho de Hefesto, é descrito por todos como a união mais fofa e mais caótica do grupo — ele constrói, ela convence um dragão a destruir.",
    curiosities:
      "Já tentou ensinar um dragão a buscar objetos como um cachorro. Funcionou. Ninguém sabe como.",
    quote:
      '"Dragões são só cachorros grandes que cospem fogo. É só saber fazer carinho."',
    icon: <Anchor className="w-8 h-8" />,
    image: "https://picsum.photos/seed/nalu/800/800",
  },
];

export default function NPCs() {
  const [selectedNPC, setSelectedNPC] = useState<(typeof npcs)[0] | null>(null);

  return (
    <div className="min-h-screen py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      <div className="text-center mb-12 md:mb-16">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl text-divine-gold mb-4 text-shadow-gold"
        >
          As Lendas
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl font-cinzel text-pearl-white/80 max-w-2xl mx-auto"
        >
          Elas vieram antes de você. Elas abriram o caminho. Agora observam — e
          às vezes intervêm.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {npcs.map((npc, idx) => (
          <motion.div
            key={npc.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-deep-ocean/60 border border-divine-gold/30 rounded-xl p-8 flex flex-col items-center text-center hover:border-divine-gold hover:shadow-[0_0_20px_rgba(245,200,66,0.2)] transition-all group"
          >
            <div className="w-16 h-16 rounded-full bg-divine-gold/10 flex items-center justify-center text-divine-gold mb-6 group-hover:scale-110 transition-transform">
              {npc.icon}
            </div>
            <h2 className="text-3xl font-cinzel-decorative text-pearl-white mb-2">
              {npc.name}
            </h2>
            <p className="font-fell italic text-divine-gold mb-6">
              {npc.epithet}
            </p>
            <blockquote className="font-fell text-pearl-white/70 italic mb-8 flex-grow">
              {npc.quote}
            </blockquote>
            <button
              onClick={() => setSelectedNPC(npc)}
              className="px-6 py-2 border border-divine-gold text-divine-gold font-cinzel uppercase tracking-wider rounded hover:bg-divine-gold hover:text-deep-ocean transition-colors w-full"
            >
              Ver ficha completa
            </button>
          </motion.div>
        ))}
      </div>

      {/* Modal / Ficha Expandida */}
      <AnimatePresence>
        {selectedNPC && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-deep-ocean/90 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#F4EBD0] text-[#2C1E16] w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg shadow-2xl relative border-4 border-[#8B5A2B]"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")",
              }}
            >
              <button
                onClick={() => setSelectedNPC(null)}
                className="absolute top-2 right-2 md:top-4 md:right-4 p-3 text-[#8B5A2B] hover:bg-[#8B5A2B]/10 rounded-full transition-colors z-10"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="p-6 md:p-12">
                <div className="text-center mb-8 md:mb-10 border-b-2 border-[#8B5A2B]/30 pb-6 md:pb-8">
                  <h2 className="text-3xl md:text-5xl font-cinzel-decorative text-[#5A3A1B] mb-2">
                    {selectedNPC.name}
                  </h2>
                  <p className="font-fell italic text-lg md:text-xl text-[#8B5A2B]">
                    {selectedNPC.epithet}
                  </p>
                </div>

                <div className="space-y-6 font-lato text-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-cinzel font-bold text-[#5A3A1B] uppercase tracking-wider text-sm mb-1">
                        Filiação Divina
                      </h3>
                      <p>{selectedNPC.divineParent}</p>
                    </div>
                    <div>
                      <h3 className="font-cinzel font-bold text-[#5A3A1B] uppercase tracking-wider text-sm mb-1">
                        Cargo / Título Atual
                      </h3>
                      <p>{selectedNPC.currentRole}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-cinzel font-bold text-[#5A3A1B] uppercase tracking-wider text-sm mb-1">
                      Aparência
                    </h3>
                    <p>{selectedNPC.appearance}</p>
                  </div>

                  <div>
                    <h3 className="font-cinzel font-bold text-[#5A3A1B] uppercase tracking-wider text-sm mb-1">
                      Personalidade
                    </h3>
                    <p>{selectedNPC.personality}</p>
                  </div>

                  <div>
                    <h3 className="font-cinzel font-bold text-[#5A3A1B] uppercase tracking-wider text-sm mb-1">
                      Habilidades Notáveis
                    </h3>
                    <p>{selectedNPC.skills}</p>
                  </div>

                  <div>
                    <h3 className="font-cinzel font-bold text-[#5A3A1B] uppercase tracking-wider text-sm mb-1">
                      Relações
                    </h3>
                    <ul className="list-disc list-inside space-y-1">
                      {selectedNPC.relations.map((rel, i) => (
                        <li key={i}>{rel}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-cinzel font-bold text-[#5A3A1B] uppercase tracking-wider text-sm mb-1">
                      História Resumida
                    </h3>
                    <p>{selectedNPC.history}</p>
                  </div>

                  <div>
                    <h3 className="font-cinzel font-bold text-[#5A3A1B] uppercase tracking-wider text-sm mb-1">
                      Curiosidades
                    </h3>
                    <p className="italic">{selectedNPC.curiosities}</p>
                  </div>

                  <div className="pt-8 mt-8 border-t-2 border-[#8B5A2B]/30">
                    <h3 className="font-cinzel font-bold text-[#5A3A1B] uppercase tracking-wider text-sm mb-4 text-center">
                      Registro Fotográfico
                    </h3>
                    <div className="max-w-md mx-auto">
                      <ScratchCard
                        imageSrc={selectedNPC.image}
                        altText={`Foto de ${selectedNPC.name}`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
