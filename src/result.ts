export type Result<T, E> =
	| {
			ok: true;
			value: T;
	  }
	| {
			ok: false;
			error: E;
	  };

export type ExtractResultValue<R> =
	Awaited<R> extends Result<infer T, unknown> ? T : never;

export type ExtractResultError<R> =
	Awaited<R> extends Result<unknown, infer E> ? E : never;

export function ok<T>(value: T): Result<T, never> {
	return { ok: true, value };
}

export function err<E>(error: E): Result<never, E> {
	return { ok: false, error };
}
