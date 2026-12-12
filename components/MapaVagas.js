"use client";

// =====================================================================
// MAPA COM OS PINOS DAS VAGAS
// Usa Leaflet (mapa gratuito, sem chave de API). Cada vaga de
// data/vagas.js vira um pino vermelho; clicar abre um balãozinho.
// =====================================================================
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import Link from "next/link";
import { MapContainer, Marker, Popup, TileLayer, ZoomControl } from "react-leaflet";
import { vagas } from "@/data/vagas";

// Centro inicial do mapa e nível de zoom (maior = mais perto).
const CENTRO_DO_MAPA = [-5.84, -35.2];
const ZOOM_INICIAL = 13;

// Pino vermelho desenhado em SVG (evita problemas com imagens do Leaflet).
const iconePino = L.divIcon({
  className: "pino-mapa",
  html: `<svg viewBox="0 0 24 24" width="30" height="30">
           <path fill="#e11d2e" stroke="#fff" stroke-width="1.2"
             d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7z"/>
           <circle cx="12" cy="9" r="2.6" fill="#fff"/>
         </svg>`,
  iconSize: [30, 30],
  iconAnchor: [15, 29], // ponta do pino
  popupAnchor: [0, -26], // onde o balão abre
});

export default function MapaVagas() {
  return (
    <MapContainer center={CENTRO_DO_MAPA} zoom={ZOOM_INICIAL} zoomControl={false} scrollWheelZoom>
      {/* Visual do mapa (claro, parecido com o do Figma) */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />

      {/* Botões + e - no canto inferior direito */}
      <ZoomControl position="bottomright" />

      {vagas.map((vaga) => (
        <Marker key={vaga.id} position={[vaga.lat, vaga.lng]} icon={iconePino}>
          <Popup>
            <strong>{vaga.titulo}</strong>
            <br />
            {vaga.empresa} · {vaga.modalidade}
            <br />
            {vaga.remuneracao}
            <br />
            <Link href="/match" className="popup-link">
              Ver no match de vagas
            </Link>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
