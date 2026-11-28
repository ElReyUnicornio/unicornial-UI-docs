import { ACCENT } from "../constants/landing";

export function palette(dark: boolean) {
  return {
    dark,
    ink: dark ? "#F4F2FF" : "#14121F",
    body: dark ? "#C9C3E6" : "#3B3850",
    muted: dark ? "#A9A3C6" : "#4B4860",
    link: dark ? "#C4B5FD" : "#5B21B6",
    accentText: dark ? "#C4B5FD" : ACCENT,
    glass: dark ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.55)",
    glassStrong: dark ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.75)",
    edge: dark ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.9)",
    chip: dark ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.8)",
    grid: dark ? "rgba(196,181,253,0.08)" : "rgba(91,33,182,0.07)",
    shadow: dark ? "rgba(0,0,0,0.5)" : "rgba(76,48,170,0.4)",
    page: dark ? "#0F0C1B" : "#F3F1FB",
    pageImage: dark
      ? "radial-gradient(900px 600px at 8% 0%, rgba(56,120,160,0.35), transparent 70%), radial-gradient(800px 700px at 95% 10%, rgba(120,60,170,0.35), transparent 70%), radial-gradient(1000px 700px at 85% 95%, rgba(60,50,150,0.4), transparent 70%)"
      : "radial-gradient(900px 600px at 8% 0%, #C9EEFF 0%, rgba(201,238,255,0) 70%), radial-gradient(800px 700px at 95% 10%, #F3D3FB 0%, rgba(243,211,251,0) 70%), radial-gradient(1000px 800px at 60% 45%, #DCD8FF 0%, rgba(220,216,255,0) 70%), radial-gradient(900px 700px at 10% 75%, #D6F0FF 0%, rgba(214,240,255,0) 70%), radial-gradient(1000px 700px at 85% 95%, #C9C3FF 0%, rgba(201,195,255,0) 70%)",
  };
}
