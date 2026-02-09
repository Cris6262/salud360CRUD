export function validateId(id: string): { valid: boolean; parsedId?: number; error?: string } {
  const parsedId = parseInt(id, 10);

  if (isNaN(parsedId)) {
    return { valid: false, error: 'ID inválido' };
  }

  return { valid: true, parsedId };
}