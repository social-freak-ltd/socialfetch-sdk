/** Minimal inline ANSI helpers — no chalk/kleur/picocolors dependency. */

const ESC = String.fromCharCode(27);

const CODES = {
	reset: `${ESC}[0m`,
	dim: `${ESC}[2m`,
	bold: `${ESC}[1m`,
	red: `${ESC}[31m`,
	green: `${ESC}[32m`,
	yellow: `${ESC}[33m`,
	cyan: `${ESC}[36m`,
} as const;

type AnsiColor = keyof typeof CODES;

/** Colors are only applied when stdout is a TTY, so piped/logged output stays plain. */
export function colorEnabled(
	stream: { isTTY?: boolean } = process.stdout,
): boolean {
	return Boolean(stream.isTTY) && process.env.NO_COLOR === undefined;
}

export function paint(
	text: string,
	color: AnsiColor,
	enabled: boolean,
): string {
	if (!enabled) return text;
	return `${CODES[color]}${text}${CODES.reset}`;
}
