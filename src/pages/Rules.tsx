import { motion } from "framer-motion";
import { BookOpen, Shield, MessageSquare, PenTool, Globe } from "lucide-react";

export default function Rules() {
  const rules = [
    {
      icon: <PenTool className="w-8 h-8 text-divine-gold" />,
      title: "Como criar seu personagem",
      content:
        "Seu personagem deve ser original. Escolha um deus pai/mãe (grego ou nórdico, com aprovação prévia para panteões não-gregos). A ficha básica inclui: Nome, Idade, Filiação, Aparência, Personalidade, História e Habilidades Iniciais. Evite personagens 'overpowered' (apelões). O crescimento acontece durante o RPG.",
    },
    {
      icon: <Globe className="w-8 h-8 text-[#9b87f5]" />,
      title: "Panteões Não-Gregos",
      content:
        "Personagens de panteões não-gregos (como o Nórdico) exigem aprovação especial dos mestres. Deuses permitidos incluem Thor, Loki, Freyja, Odin, Tyr, entre outros maiores. O jogador deve demonstrar conhecimento básico da mitologia escolhida e apresentar uma justificativa coerente para a presença do personagem no universo. As vagas para esses panteões são estritamente limitadas.",
    },
    {
      icon: <MessageSquare className="w-8 h-8 text-turquoise" />,
      title: "Como as sessões funcionam",
      content:
        "O RPG acontece via WhatsApp. As ações são descritas em texto. Use *asteriscos* para ações, travessão (—) ou aspas para falas, e // para falar em off (fora do personagem). Mantenha o bom senso no tempo de resposta e avise se for se ausentar por longos períodos durante uma cena importante.",
    },
    {
      icon: <Shield className="w-8 h-8 text-heroic-flame" />,
      title: "Conduta e respeito",
      content:
        "Respeito é a regra número um. Não toleramos preconceito, assédio ou bullying, seja em on (no jogo) ou em off. O que acontece no RPG fica no RPG — não leve conflitos de personagens para o pessoal. O mestre tem a palavra final em disputas de regras.",
    },
    {
      icon: <BookOpen className="w-8 h-8 text-mythic-olive" />,
      title: "Como entrar",
      content:
        "Para participar, preencha o formulário na aba 'Participar'. Nossa equipe de mestres avaliará sua ideia de personagem e entrará em contato. Novatos são sempre bem-vindos, e temos tutoriais para quem nunca jogou RPG por texto antes.",
    },
  ];

  return (
    <div className="min-h-screen py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl text-center text-divine-gold mb-10 sm:mb-16 text-shadow-gold">
          Como funciona o RPG
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {rules.map((rule, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`bg-deep-ocean/60 border border-divine-gold/20 p-6 sm:p-8 rounded-xl hover:border-divine-gold/50 transition-colors group relative overflow-hidden ${
                idx === rules.length - 1 && rules.length % 2 !== 0
                  ? "md:col-span-2 md:w-2/3 md:mx-auto w-full"
                  : ""
              }`}
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                {rule.icon}
              </div>
              <div className="mb-4 sm:mb-6">{rule.icon}</div>
              <h2 className="text-xl sm:text-2xl font-cinzel text-pearl-white mb-3 sm:mb-4">
                {rule.title}
              </h2>
              <p className="font-lato text-sm sm:text-base text-pearl-white/80 leading-relaxed">
                {rule.content}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
