/**
 * Shared label interpolation for component copy: `{name}`, `{n}`, `{folder}`.
 */
export function formatLabel(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  )
}
