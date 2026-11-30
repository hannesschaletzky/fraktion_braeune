// Vorschaubild beim Teilen (WhatsApp, Instagram, Google): unser Gruppenfoto aus „Wir“, bewusst ohne Logo
// (der Name steht in jeder Link-Vorschau ohnehin als Titel darunter).
// 1200 × 630, wird von src/layouts/Layout.astro für alle Seiten benutzt. Aufruf: node scripts/teilen.mjs
import sharp from 'sharp';
import { auswahl } from './fotos.mjs';

const B = 1200, H = 630;
await sharp('assets/' + auswahl['2025-timmendorf-4'])
	.rotate()
	.resize(B, H, { fit: 'cover', position: 'centre' })
	.jpeg({ quality: 88 })
	.toFile('src/assets/teilen.jpg');
console.log('src/assets/teilen.jpg erzeugt');
