import { useEffect, useRef } from "react";
export function useInactividad(activo, tiempoMs, onTimeout) {
  const timerRef = useRef(null);

  useEffect(() => {
    if (!activo || tiempoMs <= 0) return;

    const eventos = ["mousemove", "keydown", "click", "scroll"];

    const reiniciar = () => {
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(onTimeout, tiempoMs);
    };

    eventos.forEach((e) => window.addEventListener(e, reiniciar, { passive: true }));
    reiniciar(); // arrancar al activar

    return () => {
      clearTimeout(timerRef.current); 
      eventos.forEach((e) => window.removeEventListener(e, reiniciar));
    };
  }, [activo, tiempoMs, onTimeout]);
}