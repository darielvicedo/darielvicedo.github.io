export interface CalendarOptions {
	/** Año de 4 dígitos, ej. 2026 */
	year: number;
	/** Mes del 1 al 12 (1 = enero, 12 = diciembre) */
	month: number;
	/** Selector CSS del contenedor donde se insertará la tabla */
	targetSelector?: string;
	/** Día opcional a marcar dentro del mes/año indicado (1-31) */
	selectedDay?: number;
	/** Clases extra para la etiqueta <table> */
	tableClassName?: string;
	/** Clases extra para cada <span> de día */
	daySpanClassName?: string;
	/** Si es true, rellena celdas vacías antes/después con días de mes anterior/siguiente */
	showAdjacentDays?: boolean;
}

interface CalendarCell {
	day: number;
	isCurrentMonth: boolean;
	date: Date;
}

interface EventItem {
	id: string;
	day: number;
}

const EVENT_ITEMS: EventItem[] = [
	{
		id: "evento_20270102",
		day: 2,
	},
];

const WEEKDAYS_MON_FIRST = ["L", "M", "M", "J", "V", "S", "D"] as const;

/**
 * Convierte el índice de Date.getDay() (0 = domingo ... 6 = sábado)
 * a un índice empezando en lunes (0 = lunes ... 6 = domingo).
 */
function getMondayFirstIndex(jsDay: number): number {
	return (jsDay + 6) % 7;
}

function formatIsoDate(date: Date): string {
	const y = date.getFullYear();
	const m = String(date.getMonth() + 1).padStart(2, "0");
	const d = String(date.getDate()).padStart(2, "0");
	return `${y}-${m}-${d}`;
}

/**
 * Construye las filas (semanas) del mes indicado comenzando en lunes.
 */
export function buildMonthWeeks(
	year: number,
	month: number,
	showAdjacentDays = false,
): CalendarCell[][] {
	if (month < 1 || month > 12) {
		throw new RangeError(
			`El mes debe estar entre 1 y 12. Recibido: ${month}`,
		);
	}

	// En JavaScript Date, el mes es 0-indexado (0 = enero, 11 = diciembre)
	const firstDayOfMonth = new Date(year, month - 1, 1);
	const daysInMonth = new Date(year, month, 0).getDate();
	const daysInPrevMonth = new Date(year, month - 1, 0).getDate();

	const startOffset = getMondayFirstIndex(firstDayOfMonth.getDay());
	const weeks: CalendarCell[][] = [];

	let currentRow: CalendarCell[] = [];

	// 1. Celdas previas al día 1 del mes
	for (let i = startOffset - 1; i >= 0; i--) {
		const prevDay = daysInPrevMonth - i;
		const prevDate = new Date(year, month - 2, prevDay);
		currentRow.push({
			day: showAdjacentDays ? prevDay : 0,
			isCurrentMonth: false,
			date: prevDate,
		});
	}

	// 2. Días reales del mes
	for (let day = 1; day <= daysInMonth; day++) {
		currentRow.push({
			day,
			isCurrentMonth: true,
			date: new Date(year, month - 1, day),
		});

		if (currentRow.length === 7) {
			weeks.push(currentRow);
			currentRow = [];
		}
	}

	// 3. Celdas restantes de la última semana hasta completar 7 columnas
	if (currentRow.length > 0) {
		let nextDay = 1;
		while (currentRow.length < 7) {
			const nextDate = new Date(year, month, nextDay);
			currentRow.push({
				day: showAdjacentDays ? nextDay : 0,
				isCurrentMonth: false,
				date: nextDate,
			});
			nextDay++;
		}
		weeks.push(currentRow);
	}

	return weeks;
}

/**
 * Genera y monta la tabla HTML del calendario en el DOM.
 */
export function renderCalendar(
	options: CalendarOptions,
): HTMLTableElement | null {
	const {
		year,
		month,
		targetSelector = "#calendar",
		selectedDay,
		tableClassName = "table table-borderless table-dark",
		daySpanClassName = "calendar-day",
		showAdjacentDays = false,
	} = options;

	const container = document.querySelector<HTMLElement>(targetSelector);
	if (!container) return null;

	const weeks = buildMonthWeeks(year, month, showAdjacentDays);

	const theadHtml = `
    <thead>
	  <tr>
	    <th colspan="7" class="text-center p-0"><small>Enero/2027</small></th>
	  </tr>
      <tr>
        ${WEEKDAYS_MON_FIRST.map((dayName) => `<th scope="col" class="text-end py-0">${dayName}</th>`).join("")}
      </tr>
    </thead>
  `;

	const tbodyHtml = `
    <tbody>
      ${weeks
			.map((week) => {
				const cellsHtml = week
					.map((cell) => {
						if (!cell.isCurrentMonth && !showAdjacentDays) {
							return `<td class="calendar-empty text-end" aria-hidden="true"></td>`;
						}

						const iso = formatIsoDate(cell.date);
						const isSelected =
							cell.isCurrentMonth && selectedDay === cell.day;
						const stateClasses = [
							daySpanClassName,
							cell.isCurrentMonth
								? "is-current-month"
								: "is-adjacent-month",
							isSelected ? "pe-0" : "",
						]
							.filter(Boolean)
							.join(" ");

						const dayEvent = EVENT_ITEMS.filter(
							(event) => event.day === cell.day,
						)[0];

						return `
                <td data-date="${iso}" class="text-end ${stateClasses} ${cell.isCurrentMonth ? "" : "text-muted"}">
				  ${
						dayEvent
							? `<a href="/eventos/index.html#${dayEvent.id}" class="btn btn-sm btn-primary">${cell.day}</a>`
							: cell.day
					}
                </td>
              `;
					})
					.join("");

				return `<tr>${cellsHtml}</tr>`;
			})
			.join("")}
    </tbody>
  `;

	container.innerHTML = /*html*/ `
	<div class="card bg-dark">
		<div class="card-body p-1">
			<table class="${tableClassName} mb-0">
				${theadHtml}
				${tbodyHtml}
			</table>
		</div>
	<div>
    `;
	return container.querySelector<HTMLTableElement>("table");
}
