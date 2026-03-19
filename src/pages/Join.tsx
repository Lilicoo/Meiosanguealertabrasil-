import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Download, Sparkles, Upload, Image as ImageIcon } from "lucide-react";
import { GREEK_GODS, CLASSES, WEAPONS } from "../data/characterOptions";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { GoogleGenAI } from "@google/genai";

export default function Join() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [god, setGod] = useState(GREEK_GODS[0]);
  const [charClass, setCharClass] = useState(CLASSES[0]);
  const [weapon, setWeapon] = useState(WEAPONS[0]);
  const [bestFriend, setBestFriend] = useState("");
  const [backstory, setBackstory] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const sheetRef = useRef<HTMLDivElement>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const generateBackstory = async () => {
    if (!name) {
      alert("Por favor, insira um nome antes de gerar a história.");
      return;
    }
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `Crie uma história de fundo curta (máximo de 2 parágrafos) e épica para um semideus chamado ${name}, que tem ${age || 'uma idade desconhecida'} anos, filho(a) de ${god.name}, da classe ${charClass.name}, que empunha a arma ${weapon.name}. O melhor amigo no universo é ${bestFriend || 'desconhecido'}. A história deve ter um tom de aventura no estilo Percy Jackson.`;
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });
      
      setBackstory(response.text || "");
    } catch (error) {
      console.error("Erro ao gerar história:", error);
      alert("Houve um erro ao gerar a história. Tente novamente.");
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadPDF = async () => {
    if (!sheetRef.current) return;
    
    // Create a temporary clone for PDF generation to ensure it looks good
    // and has fixed dimensions for A4
    const clone = sheetRef.current.cloneNode(true) as HTMLDivElement;
    clone.style.width = "800px"; // Fixed width for consistent rendering
    clone.style.position = "absolute";
    clone.style.left = "-9999px";
    clone.style.top = "-9999px";
    document.body.appendChild(clone);

    try {
      const canvas = await html2canvas(clone, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#0a1628", // deep-ocean
      });
      
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Ficha_${name || "Semideus"}.pdf`);
    } catch (error) {
      console.error("Erro ao gerar PDF:", error);
      alert("Houve um erro ao gerar o PDF.");
    } finally {
      document.body.removeChild(clone);
    }
  };

  return (
    <div className="min-h-screen py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl md:text-6xl text-center text-divine-gold mb-6 md:mb-12 text-shadow-gold">
          Criar Personagem
        </h1>
        <p className="text-center font-cinzel text-pearl-white/80 mb-8 md:mb-12 text-base md:text-lg max-w-3xl mx-auto">
          Forje seu destino. Crie sua ficha de personagem, gere uma história épica com IA e baixe seu PDF personalizado com as cores do seu Parente Divino.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form Section */}
          <div className="bg-deep-ocean/60 border border-divine-gold/30 p-6 md:p-8 rounded-xl shadow-[0_0_30px_rgba(10,22,40,0.8)] space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block font-cinzel text-divine-gold mb-2">Nome do Personagem</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-deep-ocean border border-divine-gold/20 rounded px-4 py-3 text-pearl-white focus:outline-none focus:border-divine-gold transition-colors"
                  placeholder="Ex: Perseus Jackson"
                />
              </div>
              <div>
                <label className="block font-cinzel text-divine-gold mb-2">Idade</label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full bg-deep-ocean border border-divine-gold/20 rounded px-4 py-3 text-pearl-white focus:outline-none focus:border-divine-gold transition-colors"
                  placeholder="Ex: 16"
                />
              </div>
            </div>

            <div>
              <label className="block font-cinzel text-divine-gold mb-2">Parente Divino (Panteão Grego)</label>
              <select
                value={god.name}
                onChange={(e) => setGod(GREEK_GODS.find(g => g.name === e.target.value) || GREEK_GODS[0])}
                className="w-full bg-deep-ocean border border-divine-gold/20 rounded px-4 py-3 text-pearl-white focus:outline-none focus:border-divine-gold transition-colors appearance-none"
              >
                {GREEK_GODS.map((g) => (
                  <option key={g.name} value={g.name}>{g.name} - {g.domain}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block font-cinzel text-divine-gold mb-2">Classe</label>
                <select
                  value={charClass.name}
                  onChange={(e) => setCharClass(CLASSES.find(c => c.name === e.target.value) || CLASSES[0])}
                  className="w-full bg-deep-ocean border border-divine-gold/20 rounded px-4 py-3 text-pearl-white focus:outline-none focus:border-divine-gold transition-colors appearance-none"
                >
                  {CLASSES.map((c) => (
                    <option key={c.name} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-cinzel text-divine-gold mb-2">Arma Lendária</label>
                <select
                  value={weapon.name}
                  onChange={(e) => setWeapon(WEAPONS.find(w => w.name === e.target.value) || WEAPONS[0])}
                  className="w-full bg-deep-ocean border border-divine-gold/20 rounded px-4 py-3 text-pearl-white focus:outline-none focus:border-divine-gold transition-colors appearance-none"
                >
                  {WEAPONS.map((w) => (
                    <option key={w.name} value={w.name}>{w.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block font-cinzel text-divine-gold mb-2">Melhor Amigo no Universo</label>
              <input
                type="text"
                value={bestFriend}
                onChange={(e) => setBestFriend(e.target.value)}
                className="w-full bg-deep-ocean border border-divine-gold/20 rounded px-4 py-3 text-pearl-white focus:outline-none focus:border-divine-gold transition-colors"
                placeholder="Ex: Grover, Annabeth, Leo..."
              />
            </div>

            <div>
              <label className="block font-cinzel text-divine-gold mb-2">Foto do Personagem</label>
              <div className="flex items-center space-x-4">
                <label className="cursor-pointer flex items-center space-x-2 bg-deep-ocean border border-divine-gold/20 hover:border-divine-gold px-4 py-3 rounded text-pearl-white transition-colors">
                  <Upload className="w-5 h-5" />
                  <span>Escolher Imagem</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                </label>
                {photo && <span className="text-sm text-green-400">Imagem carregada!</span>}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-end mb-2">
                <label className="block font-cinzel text-divine-gold">História de Fundo</label>
                <button
                  type="button"
                  onClick={generateBackstory}
                  disabled={isGenerating}
                  className="flex items-center space-x-1 text-xs bg-heroic-flame/20 hover:bg-heroic-flame/40 text-heroic-flame px-3 py-1 rounded transition-colors disabled:opacity-50"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>{isGenerating ? "Gerando..." : "Gerar com IA"}</span>
                </button>
              </div>
              <textarea
                rows={6}
                value={backstory}
                onChange={(e) => setBackstory(e.target.value)}
                className="w-full bg-deep-ocean border border-divine-gold/20 rounded px-4 py-3 text-pearl-white focus:outline-none focus:border-divine-gold transition-colors resize-none"
                placeholder="Escreva a história do seu personagem ou use a IA para gerar uma."
              ></textarea>
            </div>
          </div>

          {/* Preview Section */}
          <div className="space-y-6">
            <div className="sticky top-24">
              <h2 className="font-cinzel text-2xl text-divine-gold mb-4 text-center">Pré-visualização da Ficha</h2>
              
              {/* Character Sheet to Capture */}
              <div 
                ref={sheetRef} 
                className={`relative overflow-hidden rounded-xl border-4 border-divine-gold/50 bg-gradient-to-br ${god.color} p-1.5 shadow-2xl`}
              >
                <div className="bg-deep-ocean/95 h-full w-full rounded-lg p-8 text-pearl-white relative z-10 flex flex-col">
                  
                  {/* Header */}
                  <div className="flex items-start space-x-6 border-b border-divine-gold/30 pb-6 mb-6">
                    <div className="w-32 h-32 rounded-full border-2 border-divine-gold overflow-hidden bg-deep-ocean flex-shrink-0 flex items-center justify-center">
                      {photo ? (
                        <img src={photo} alt="Avatar" className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon className="w-12 h-12 text-pearl-white/20" />
                      )}
                    </div>
                    <div className="flex-grow pt-2">
                      <h2 className="text-4xl font-cinzel-decorative text-divine-gold mb-1 uppercase tracking-wider">
                        {name || "Nome do Personagem"}
                      </h2>
                      <p className="text-xl font-cinzel text-pearl-white/90 italic">
                        Filho(a) de {god.name}
                      </p>
                      <div className="flex space-x-4 mt-3 text-sm font-lato text-pearl-white/70">
                        <span className="bg-white/10 px-3 py-1 rounded-full">Idade: {age || "?"}</span>
                        <span className="bg-white/10 px-3 py-1 rounded-full">Classe: {charClass.name}</span>
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="grid grid-cols-2 gap-8 mb-6">
                    <div>
                      <h3 className="font-cinzel text-divine-gold mb-2 border-b border-divine-gold/20 pb-1">Domínio Divino</h3>
                      <p className="font-lato text-sm text-pearl-white/80">{god.domain}</p>
                    </div>
                    <div>
                      <h3 className="font-cinzel text-divine-gold mb-2 border-b border-divine-gold/20 pb-1">Arma Lendária</h3>
                      <p className="font-lato text-sm text-pearl-white/80 font-semibold">{weapon.name}</p>
                      <p className="font-lato text-xs text-pearl-white/60 mt-1">{weapon.desc}</p>
                    </div>
                    <div>
                      <h3 className="font-cinzel text-divine-gold mb-2 border-b border-divine-gold/20 pb-1">Habilidade de Classe</h3>
                      <p className="font-lato text-sm text-pearl-white/80">{charClass.desc}</p>
                    </div>
                    <div>
                      <h3 className="font-cinzel text-divine-gold mb-2 border-b border-divine-gold/20 pb-1">Melhor Amigo</h3>
                      <p className="font-lato text-sm text-pearl-white/80">{bestFriend || "Nenhum"}</p>
                    </div>
                  </div>

                  {/* Backstory */}
                  <div className="flex-grow">
                    <h3 className="font-cinzel text-divine-gold mb-3 border-b border-divine-gold/20 pb-1">História</h3>
                    <div className="font-fell text-pearl-white/80 leading-relaxed text-sm whitespace-pre-wrap">
                      {backstory || "A história deste herói ainda não foi escrita..."}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="mt-8 pt-4 border-t border-divine-gold/20 text-center">
                    <p className="font-cinzel-decorative text-divine-gold/50 text-sm">Entre Dois Mundos RPG</p>
                  </div>
                </div>
              </div>

              <button
                onClick={downloadPDF}
                className="w-full mt-6 flex items-center justify-center space-x-2 bg-gradient-to-r from-divine-gold to-heroic-flame text-deep-ocean font-cinzel font-bold uppercase tracking-wider py-4 rounded hover:scale-[1.02] transition-transform shadow-[0_0_15px_rgba(245,200,66,0.3)]"
              >
                <Download className="w-5 h-5" />
                <span>Baixar Ficha em PDF</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
