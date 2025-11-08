"use client";

import { useEffect, useRef } from "react";

const CANVAS_BG = ["#060812", "#1c2240"];

const HUMAN_COLORS = [
  { skin: "#f9d4b7", outfit: "#ff4d4d", weapon: "#b0bec5" },
  { skin: "#f0b58e", outfit: "#ffa000", weapon: "#cfd8dc" },
  { skin: "#f5c39c", outfit: "#ff6f61", weapon: "#d7ccc8" }
];

export default function AlienScene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrame;
    let frame = 0;
    const dpr = window.devicePixelRatio || 1;

    const stars = new Array(60).fill(0).map(() => ({
      x: Math.random(),
      y: Math.random(),
      speed: 0.0005 + Math.random() * 0.001
    }));

    const humans = HUMAN_COLORS.map((palette, index) => ({
      palette,
      offset: -index * 160,
      stride: Math.random() * 0.4 + 0.4
    }));

    const tears = [];

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const drawGradientSky = (width, height) => {
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, CANVAS_BG[0]);
      gradient.addColorStop(1, CANVAS_BG[1]);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    };

    const drawStars = (width, height) => {
      ctx.fillStyle = "rgba(255,255,255,0.7)";
      stars.forEach((star) => {
        star.x -= star.speed;
        if (star.x < 0) star.x = 1;
        const starX = star.x * width;
        const starY = star.y * height;
        ctx.beginPath();
        ctx.arc(starX, starY, 1.5 + Math.random() * 1, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const drawAlien = (width, height, progress) => {
      const baseX = width * 0.45 + Math.sin(progress * 0.8) * 40;
      const baseY = height * 0.62 + Math.sin(progress * 3) * 6;

      // Shadow
      ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
      ctx.beginPath();
      ctx.ellipse(baseX, baseY + 65, 60, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      // Body
      ctx.fillStyle = "#58ff93";
      ctx.beginPath();
      ctx.ellipse(baseX, baseY, 60, 80, 0, 0, Math.PI * 2);
      ctx.fill();

      // Head
      ctx.beginPath();
      ctx.ellipse(baseX, baseY - 80, 45, 60, 0, 0, Math.PI * 2);
      ctx.fill();

      // Eyes
      ctx.fillStyle = "#0f1b26";
      const eyeOffset = 20;
      const blink = Math.abs(Math.sin(progress * 2));
      ctx.beginPath();
      ctx.ellipse(baseX - eyeOffset, baseY - 85, 12, 20 * blink + 2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(baseX + eyeOffset, baseY - 85, 12, 20 * blink + 2, 0, 0, Math.PI * 2);
      ctx.fill();

      // Mouth
      ctx.strokeStyle = "#0f1b26";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(baseX, baseY - 50, 22, Math.PI * 0.1, Math.PI * 0.9);
      ctx.stroke();

      // Arms
      ctx.strokeStyle = "#58ff93";
      ctx.lineWidth = 16;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(baseX - 50, baseY - 10);
      ctx.quadraticCurveTo(baseX - 100, baseY + 10, baseX - 60, baseY + 60);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(baseX + 50, baseY - 10);
      ctx.quadraticCurveTo(baseX + 100, baseY + 10, baseX + 70, baseY + 80);
      ctx.stroke();

      // Legs
      ctx.beginPath();
      ctx.moveTo(baseX - 20, baseY + 50);
      ctx.quadraticCurveTo(baseX - 10, baseY + 110, baseX - 35, baseY + 140);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(baseX + 20, baseY + 50);
      ctx.quadraticCurveTo(baseX + 10, baseY + 110, baseX + 40, baseY + 140);
      ctx.stroke();

      // Tears
      if (frame % 6 === 0) {
        tears.push({
          x: baseX - eyeOffset,
          y: baseY - 60,
          vy: 1 + Math.random(),
          life: 0
        });
        tears.push({
          x: baseX + eyeOffset,
          y: baseY - 60,
          vy: 1 + Math.random(),
          life: 0
        });
      }
    };

    const drawTears = () => {
      ctx.fillStyle = "rgba(80, 190, 255, 0.85)";
      for (let i = tears.length - 1; i >= 0; i -= 1) {
        const tear = tears[i];
        tear.y += tear.vy * 4;
        tear.x += Math.sin(tear.life) * 1.5;
        tear.life += 0.15;
        ctx.beginPath();
        ctx.ellipse(tear.x, tear.y, 6, 12, 0, 0, Math.PI * 2);
        ctx.fill();
        if (tear.y > canvas.height / dpr) {
          tears.splice(i, 1);
        }
      }
    };

    const drawHumans = (width, height, progress) => {
      humans.forEach((human, idx) => {
        const baseX = width * 0.62 + human.offset + progress * 160 + idx * 20;
        const baseY = height * 0.68 + Math.sin(progress * (3 + idx)) * 6;
        const palette = human.palette;

        // Shadow
        ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
        ctx.beginPath();
        ctx.ellipse(baseX, baseY + 65, 48, 10, 0, 0, Math.PI * 2);
        ctx.fill();

        // Body
        ctx.fillStyle = palette.outfit;
        ctx.beginPath();
        ctx.ellipse(baseX, baseY, 40, 65, Math.PI * 0.06, 0, Math.PI * 2);
        ctx.fill();

        // Head
        ctx.fillStyle = palette.skin;
        ctx.beginPath();
        ctx.ellipse(baseX, baseY - 70, 28, 32, 0, 0, Math.PI * 2);
        ctx.fill();

        // Eyes
        ctx.fillStyle = "#1b1b1b";
        ctx.beginPath();
        ctx.arc(baseX - 8, baseY - 75, 4, 0, Math.PI * 2);
        ctx.arc(baseX + 8, baseY - 75, 4, 0, Math.PI * 2);
        ctx.fill();

        // Arms with axes
        ctx.strokeStyle = palette.skin;
        ctx.lineWidth = 10;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(baseX + 22, baseY - 15);
        ctx.quadraticCurveTo(baseX + 70, baseY - 40, baseX + 80, baseY - 90);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(baseX - 22, baseY - 15);
        ctx.quadraticCurveTo(baseX - 70, baseY + 10, baseX - 65, baseY + 50);
        ctx.stroke();

        // Weapon handle
        ctx.strokeStyle = "#4e342e";
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(baseX + 80, baseY - 90);
        ctx.lineTo(baseX + 85, baseY - 40);
        ctx.stroke();

        // Blade
        ctx.fillStyle = palette.weapon;
        ctx.beginPath();
        ctx.moveTo(baseX + 80, baseY - 90);
        ctx.quadraticCurveTo(baseX + 115, baseY - 85, baseX + 100, baseY - 45);
        ctx.lineTo(baseX + 80, baseY - 40);
        ctx.closePath();
        ctx.fill();

        // Legs
        ctx.strokeStyle = palette.outfit;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(baseX - 12, baseY + 40);
        ctx.quadraticCurveTo(
          baseX - 25,
          baseY + 80 + Math.sin(progress * 4 + idx) * 6,
          baseX - 20,
          baseY + 115
        );
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(baseX + 12, baseY + 40);
        ctx.quadraticCurveTo(
          baseX + 25,
          baseY + 80 + Math.cos(progress * 3 + idx) * 6,
          baseX + 20,
          baseY + 115
        );
        ctx.stroke();
      });
    };

    const drawTerrain = (width, height) => {
      const horizon = height * 0.75;
      const gradient = ctx.createLinearGradient(0, horizon, 0, height);
      gradient.addColorStop(0, "#273043");
      gradient.addColorStop(1, "#131521");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, horizon, width, height - horizon);

      ctx.strokeStyle = "rgba(88, 255, 147, 0.3)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      const waveAmplitude = 14;
      const waveFrequency = 0.004;
      for (let x = 0; x <= width; x += 5) {
        const y =
          horizon +
          Math.sin((x + frame * 2) * waveFrequency) * waveAmplitude +
          Math.cos((x * 0.5 + frame * 1.3) * waveFrequency) * (waveAmplitude / 2);
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    };

    const loop = () => {
      frame += 1;
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      drawGradientSky(width, height);
      drawStars(width, height);
      drawTerrain(width, height);
      const progress = (frame % 1000) / 60;
      drawAlien(width, height, progress);
      drawHumans(width, height, progress);
      drawTears();
      animationFrame = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="alien-canvas"
      style={{
        width: "100%",
        maxWidth: "960px",
        height: "540px",
        borderRadius: "24px",
        background: "#060812",
        boxShadow: "0 20px 60px rgba(12, 18, 46, 0.65)",
        border: "1px solid rgba(88, 255, 147, 0.2)"
      }}
    />
  );
}
