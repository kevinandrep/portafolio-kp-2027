import { ImageResponse } from "next/og";
export const alt = "Kevin Pizarro. Desarrollador Frontend Junior. React, TypeScript y Next.js. Huancayo, Perú.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f4f7fb", color: "#152d46", padding: "70px", fontFamily: "sans-serif" }}><div style={{ display: "flex", justifyContent: "space-between", fontSize: 27 }}><span>Kevin Pizarro</span><span style={{ color: "#365fd6" }}>Frontend Junior</span></div><div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.1, letterSpacing: "-4px" }}><span>Interfaces para</span><span>el mundo real.</span></div><div style={{ display: "flex", justifyContent: "space-between", borderTop: "2px solid #d6e0ed", paddingTop: "25px", fontSize: 24 }}><span>React / TypeScript / Next.js</span><span>Huancayo, Perú</span></div></div>, size);
}
