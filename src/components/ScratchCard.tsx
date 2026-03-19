import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

interface ScratchCardProps {
  imageSrc: string;
  altText: string;
}

export default function ScratchCard({ imageSrc, altText }: ScratchCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = container.offsetWidth;
      canvas.height = container.offsetHeight;

      // Draw fog gradient
      const gradient = ctx.createLinearGradient(
        0,
        0,
        canvas.width,
        canvas.height,
      );
      gradient.addColorStop(0, "#4a5568"); // gray-600
      gradient.addColorStop(1, "#2d3748"); // gray-800

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Add text
      ctx.font = '20px "Cinzel Decorative"';
      ctx.fillStyle = "#F5C842"; // divine-gold
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(
        "✦ Raspe para revelar ✦",
        canvas.width / 2,
        canvas.height / 2,
      );
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    let isDrawing = false;
    let lastX = 0;
    let lastY = 0;

    const getMousePos = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clientX =
        "touches" in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY =
        "touches" in e ? e.touches[0].clientY : (e as MouseEvent).clientY;
      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
      };
    };

    const startDrawing = (e: MouseEvent | TouchEvent) => {
      isDrawing = true;
      const pos = getMousePos(e);
      lastX = pos.x;
      lastY = pos.y;
    };

    const stopDrawing = () => {
      isDrawing = false;
      checkReveal();
    };

    const draw = (e: MouseEvent | TouchEvent) => {
      if (!isDrawing || isRevealed) return;
      e.preventDefault(); // Prevent scrolling on touch

      const pos = getMousePos(e);

      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(pos.x, pos.y);
      ctx.lineWidth = 40;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();

      lastX = pos.x;
      lastY = pos.y;
    };

    const checkReveal = () => {
      if (isRevealed) return;

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = imageData.data;
      let transparentPixels = 0;

      for (let i = 3; i < pixels.length; i += 4) {
        if (pixels[i] === 0) transparentPixels++;
      }

      const totalPixels = pixels.length / 4;
      const percentRevealed = (transparentPixels / totalPixels) * 100;

      if (percentRevealed > 60) {
        setIsRevealed(true);
      }
    };

    canvas.addEventListener("mousedown", startDrawing);
    canvas.addEventListener("mousemove", draw);
    canvas.addEventListener("mouseup", stopDrawing);
    canvas.addEventListener("mouseleave", stopDrawing);

    canvas.addEventListener("touchstart", startDrawing, { passive: false });
    canvas.addEventListener("touchmove", draw, { passive: false });
    canvas.addEventListener("touchend", stopDrawing);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      canvas.removeEventListener("mousedown", startDrawing);
      canvas.removeEventListener("mousemove", draw);
      canvas.removeEventListener("mouseup", stopDrawing);
      canvas.removeEventListener("mouseleave", stopDrawing);
      canvas.removeEventListener("touchstart", startDrawing);
      canvas.removeEventListener("touchmove", draw);
      canvas.removeEventListener("touchend", stopDrawing);
    };
  }, [isRevealed]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-80 rounded-lg overflow-hidden bg-deep-ocean border border-divine-gold/30"
    >
      {/* Placeholder Silhouette */}
      <div className="absolute inset-0 flex items-center justify-center opacity-20">
        <svg
          className="w-32 h-32 text-divine-gold"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
        </svg>
      </div>

      {/* Actual Image (if provided) */}
      {imageSrc && (
        <img
          src={imageSrc}
          alt={altText}
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      )}

      {/* Scratch Canvas */}
      <motion.canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full cursor-crosshair touch-none"
        animate={{ opacity: isRevealed ? 0 : 1 }}
        transition={{ duration: 1 }}
        style={{ pointerEvents: isRevealed ? "none" : "auto" }}
      />
    </div>
  );
}
