"use client";
import { useEffect, useRef } from "react";
export default function Artwork() {
  const sun = useRef<HTMLCanvasElement>(null),
    blue = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let seed = 472;
    function rand() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    function grain(ctx: CanvasRenderingContext2D, amount: number) {
      const frame = ctx.getImageData(0, 0, 720, 480),
        a = frame.data;
      for (let j = 0; j < a.length; j += 4) {
        const n = (rand() - 0.5) * amount;
        for (let k = 0; k < 3; k++) a[j + k] += n;
      }
      ctx.putImageData(frame, 0, 0);
    }
    const sky = sun.current!.getContext("2d")!;
    const grad = sky.createLinearGradient(0, 0, 0, 480);
    grad.addColorStop(0, "#ef4722");
    grad.addColorStop(0.56, "#ff9752");
    grad.addColorStop(1, "#ffdb8f");
    sky.fillStyle = grad;
    sky.fillRect(0, 0, 720, 480);
    sky.fillStyle = "#ffedbc";
    sky.beginPath();
    sky.arc(414, 205, 99, 0, Math.PI * 2);
    sky.fill();
    ["#f37538", "#d74923", "#a52b19", "#671e18", "#321919", "#171619"].forEach(
      (color, i) => {
        sky.fillStyle = color;
        sky.beginPath();
        sky.moveTo(0, 480);
        let noise = 0;
        for (let x = 0; x <= 720; x++) {
          noise = noise * 0.96 + (rand() - 0.5) * 5;
          const y =
            223 +
            40 * i +
            43 * Math.sin(x / 163 + 2.2 * i) +
            17 * Math.sin(x / 51 + i) +
            noise +
            Math.sin(x / 14) * 3;
          sky.lineTo(x, y - rand() * (i > 3 ? 14 : 3));
        }
        sky.lineTo(720, 480);
        sky.fill();
      },
    );
    grain(sky, 30);
    const orbit = blue.current!.getContext("2d")!;
    orbit.fillStyle = "#343bed";
    orbit.fillRect(0, 0, 720, 480);
    orbit.translate(360, 240);
    orbit.rotate(-0.56);
    for (let i = 0; i < 175; i++) {
      const a = (i * Math.PI) / 175,
        x = 236 * Math.cos(a),
        y = 96 * Math.sin(2 * a);
      orbit.beginPath();
      orbit.ellipse(x, y, 115, 192, a * 2.2, 0, Math.PI * 2);
      orbit.strokeStyle = "rgba(228,243,255,.74)";
      orbit.lineWidth = 1.7;
      orbit.stroke();
    }
    orbit.resetTransform();
    grain(orbit, 22);
  }, []);
  return (
    <div
      className="art"
      aria-label="Examples of a color palette, type specimen and design skill"
    >
      <figure className="card sunset">
        <canvas
          ref={sun}
          width="720"
          height="480"
          aria-label="Layered mountains at sunset"
        ></canvas>
        <figcaption>
          <span className="label">
            <i>◉</i>Color palette
          </span>
          <div className="swatches">
            <b></b>
            <b></b>
            <b></b>
            <b></b>
            <b></b>
            <b></b>
          </div>
        </figcaption>
      </figure>
      <figure className="card type">
        <div className="paper">
          Aa<span>Regular / 400</span>
        </div>
        <figcaption>
          <span className="label">
            <i>T</i>Typography
          </span>
          <strong>Cal Sans</strong>
        </figcaption>
      </figure>
      <figure className="card blue">
        <canvas
          ref={blue}
          width="720"
          height="480"
          aria-label="Blue abstract line artwork"
        ></canvas>
        <figcaption>
          <span className="label">
            <i>⌘</i>Agent skill
          </span>
          <strong>
            SKILL.md <em>✓</em>
          </strong>
        </figcaption>
      </figure>
    </div>
  );
}
