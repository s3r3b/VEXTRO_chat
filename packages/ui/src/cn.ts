export type ClassInput = string | false | null | undefined;

export function cn(...inputs: readonly ClassInput[]): string {
  return inputs.filter((value): value is string => Boolean(value)).join(' ');
}
