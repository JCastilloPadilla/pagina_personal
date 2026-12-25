/** Hora de Mazatlán para quien visita el sitio desde otro lugar. */
export const HOME_ZONE = 'America/Mazatlan';

/** Minutos de diferencia entre una zona y UTC en un instante dado. */
function offsetMinutes(date: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
  }).formatToParts(date);
  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  const local = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'));

  return Math.round((local - Math.floor(date.getTime() / 60_000) * 60_000) / 60_000);
}

/** «3:52 p. m.» */
export function formatHomeTime(date: Date): string {
  return new Intl.DateTimeFormat('es-MX', {
    timeZone: HOME_ZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
    .format(date)
    // Cada navegador espacia distinto «p. m.»; los espacios duros evitan cortes.
    .replace(/\s*([ap])\.\s*m\./i, '\u00a0$1.\u00a0m.');
}

/** «En Mazatlán son las 3:52 p. m., 2 horas menos que donde estás.» */
export function describeLocalTime(date: Date, visitorZone: string): string {
  const time = formatHomeTime(date);
  const verb = /^1:/.test(time) ? 'es la' : 'son las';
  const diff = offsetMinutes(date, HOME_ZONE) - offsetMinutes(date, visitorZone);

  // «p. m.» ya termina en punto.
  if (diff === 0) return `En Mazatlán ${verb} ${time}`;

  const hours = Math.floor(Math.abs(diff) / 60);
  const minutes = Math.abs(diff) % 60;
  const gap = [
    hours && `${hours} ${hours === 1 ? 'hora' : 'horas'}`,
    minutes && `${minutes} minutos`,
  ]
    .filter(Boolean)
    .join(' y ');

  return `En Mazatlán ${verb} ${time}, ${gap} ${diff < 0 ? 'menos' : 'más'} que donde estás.`;
}

/** Mantiene al día el texto de un elemento; `render` decide qué se escribe. */
export function initLocalTime(
  element: HTMLElement,
  render: (now: Date, visitorZone: string) => string,
): void {
  const visitorZone = Intl.DateTimeFormat().resolvedOptions().timeZone || HOME_ZONE;
  let timer: number | undefined;

  const update = () => {
    window.clearTimeout(timer);
    const now = new Date();
    element.textContent = render(now, visitorZone);
    // Se actualiza justo al cambiar el minuto, no cada segundo.
    timer = window.setTimeout(update, 60_000 - (now.getTime() % 60_000) + 50);
  };

  update();
  // Una pestaña dormida puede atrasar el temporizador: se corrige al volver.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) update();
  });
}
