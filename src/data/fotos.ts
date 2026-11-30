import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import credits from '../assets/fotos/credits.json';
import farben from '../assets/fotos/farben.json';

const dateien = import.meta.glob<{ default: ImageMetadata }>('../assets/fotos/*.jpg', { eager: true });

export interface Foto {
	bild: ImageMetadata;
	/** Nur für Screenreader, wird nicht angezeigt */
	alt: string;
	credit: string | null;
}

/** Foto aus src/assets/fotos/ (erzeugt von scripts/fotos.mjs) */
export function foto(name: string, alt: string): Foto {
	const datei = dateien[`../assets/fotos/${name}.jpg`];
	if (!datei) throw new Error(`Foto fehlt: ${name} (node scripts/fotos.mjs ausführen)`);
	return { bild: datei.default, alt, credit: (credits as Record<string, string | null>)[name] ?? null };
}

/** URL der großen Fassung für die Lightbox */
export async function grossUrl(f: Foto) {
	return (await getImage({ src: f.bild, width: 1800, format: 'webp' })).src;
}

/** Durchschnittsfarbe des Fotos (scripts/fotos.mjs): füllt den Rahmen, bis das Foto geladen ist.
 *  Für Bilder außerhalb von src/assets/fotos/ gibt es keine, dann bleibt der Rahmen wie er ist. */
export function farbe(bild: ImageMetadata): string | undefined {
	const name = bild.src.split('?')[0].split('/').pop()!.split('.')[0];
	return (farben as Record<string, string>)[name];
}

/** style-Attribut für das <img>: Platzhalterfarbe, optional mit Bildausschnitt */
export function bildStil(bild: ImageMetadata, fokus?: string) {
	const teile = [farbe(bild) && `background-color: ${farbe(bild)}`, fokus && `object-position: ${fokus}`].filter(Boolean);
	return teile.length ? teile.join('; ') : undefined;
}
