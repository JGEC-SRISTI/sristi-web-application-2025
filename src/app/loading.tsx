'use client';

import { useEffect, useRef, useState } from 'react';
import { Progress } from '@/components/ui/progress'; // Adjust import path if needed

const Loading = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(13);
  const [loadingText, setLoadingText] = useState('Initializing System...');

  // Effect to simulate loading progress
  useEffect(() => {
    const texts = [
      'Connecting to the Matrix...',
      'Compiling Kernels...',
      'Waking up...',
      'System Ready.',
    ];
    let textIndex = 0;

    const timer = setTimeout(() => {
      setProgress(66);
      setLoadingText(texts[textIndex++]);
      const interval = setInterval(() => {
        setLoadingText(texts[textIndex++]);
        if (textIndex === texts.length) {
          setProgress(100);
          clearInterval(interval);
        }
      }, 1500);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // Effect for the Matrix rain animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const katakana = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン';
    const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const nums = '0123456789';
    const alphabet = katakana + latin + nums;

    const fontSize = 16;
    const columns = Math.floor(canvas.width / fontSize);

    const rainDrops: number[] = [];
    for (let x = 0; x < columns; x++) {
      rainDrops[x] = 1;
    }

    const draw = () => {
      context.fillStyle = 'rgba(0, 0, 0, 0.05)';
      context.fillRect(0, 0, canvas.width, canvas.height);

      context.fillStyle = '#0F0'; // Green text
      context.font = `${fontSize}px monospace`;

      for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        context.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          rainDrops[i] = 0;
        }
        rainDrops[i]++;
      }
    };

    const intervalId = setInterval(draw, 30);

    // Cleanup function
    return () => {
      clearInterval(intervalId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black">
      {/* Canvas for the Matrix rain effect */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 h-full w-full" />

      {/* Content overlay */}
      <div className="relative z-10 flex flex-col items-center space-y-4">
        <h1 className="font-[sharemono] text-2xl tracking-widest text-green-500 animate-pulse md:text-3xl">
          {loadingText}
        </h1>
        <Progress value={progress} className="w-[60vw] max-w-sm" />
      </div>
    </div>
  );
};

export default Loading