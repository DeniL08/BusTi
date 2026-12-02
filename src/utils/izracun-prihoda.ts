export function oblikujStatusZamude(zamudaMinut: number, odpovedan?: boolean): string {
  if (odpovedan) {
    return 'Vožnja je odpovedana';
  }
  if (zamudaMinut <= 0) {
    return 'Vozi po voznem redu';
  }
  return `Zamuda: +${zamudaMinut} min`;
}