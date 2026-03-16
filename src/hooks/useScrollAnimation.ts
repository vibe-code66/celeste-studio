"use client";

import { useEffect, useRef, useState, useCallback } from "react";

export function useScrollAnimation(totalFrames: number) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const preloadFrames = useCallback(async () => {
    const frames: HTMLImageElement[] = [];

    const criticalPromises = Array.from({ length: 20 }, (_, i) => {
      return new Promise<HTMLImageElement>((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(img);
        img.src = `/frames/frame_${String(i + 1).padStart(4, "0")}.webp`;
        frames[i] = img;
      });
    });

    await Promise.all(criticalPromises);
    setIsLoaded(true);

    for (let i = 20; i < totalFrames; i++) {
      const img = new Image();
      img.src = `/frames/frame_${String(i + 1).padStart(4, "0")}.webp`;
      frames[i] = img;
    }

    framesRef.current = frames;
  }, [totalFrames]);

  useEffect(() => {
    preloadFrames();
  }, [preloadFrames]);

  const updateFrame = useCallback(
    (progress: number) => {
      const canvas = canvasRef.current;
      if (!canvas || !framesRef.current.length) return;

      const frameIndex = Math.min(
        Math.floor(progress * (totalFrames - 1)),
        totalFrames - 1
      );

      const frame = framesRef.current[frameIndex];
      if (!frame?.complete) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.drawImage(frame, 0, 0, canvas.width, canvas.height);
    },
    [totalFrames]
  );

  return { canvasRef, isLoaded, updateFrame };
}
