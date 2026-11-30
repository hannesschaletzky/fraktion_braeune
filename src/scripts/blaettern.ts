// Rechner mit Maus: seitlich scrollende Reihen (Fotos, Videos) lassen sich ohne Trackpad schlecht blättern, und man
// sieht nicht, dass es weitergeht. Jede Reihe, die übersteht, läuft deshalb am Rand weich aus und bekommt dort einen
// Blätterknopf (Stil in src/styles/blaettern.css). Handy und Tablet wischen wie gewohnt, dort passiert nichts.
import '../styles/blaettern.css';

const maus = matchMedia('(hover: hover) and (pointer: fine)');

function knopf(text: string, label: string, klasse: string) {
	const k = document.createElement('button');
	k.type = 'button';
	k.className = `blaetter-knopf ${klasse}`;
	k.textContent = text;
	k.setAttribute('aria-label', label);
	return k;
}

function einrichten(reihe: HTMLElement) {
	const rahmen = document.createElement('div');
	rahmen.className = 'reihe-rahmen';
	reihe.before(rahmen);
	rahmen.append(reihe);
	const zurueck = knopf('‹', 'Weiter nach links', 'links');
	const vor = knopf('›', 'Weiter nach rechts', 'rechts');
	rahmen.append(zurueck, vor);

	const schritt = (r: 1 | -1) => reihe.scrollBy({ left: r * reihe.clientWidth * 0.8, behavior: 'smooth' });
	zurueck.addEventListener('click', () => schritt(-1));
	vor.addEventListener('click', () => schritt(1));

	const zeigen = () => {
		// Toleranz: Das Einrasten (scroll-snap) lässt die Reihe am Anfang/Ende ein paar Pixel versetzt stehen
		const rest = reihe.scrollWidth - reihe.clientWidth;
		const anfang = reihe.scrollLeft < 24;
		const ende = reihe.scrollLeft > rest - 24;
		rahmen.classList.toggle('blaetterbar', rest > 24);
		rahmen.classList.toggle('am-anfang', anfang);
		rahmen.classList.toggle('am-ende', ende);
		zurueck.disabled = anfang;
		vor.disabled = ende;
	};
	reihe.addEventListener('scroll', zeigen, { passive: true });
	new ResizeObserver(zeigen).observe(reihe);
	zeigen();
}

export function blaetterknoepfe() {
	if (!maus.matches) return;
	document.querySelectorAll<HTMLElement>('.weitere').forEach(einrichten);
}
