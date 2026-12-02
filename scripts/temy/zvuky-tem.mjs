// Zvuky k témam, ktoré vznikli pred 2. 12. 2026 (id témy → { popiska: zvuk }).
// Popiska musí byť presne text bodu, uzla alebo obrázka v téme (na veľkosti písmen nezáleží). Zoznam zvukov: scripts/zvuk-src.js.
const ono = t => 'ono:' + t;
export default {
  'hudobne-nastroje': { Husle: 'husle', Bubon: 'bubon', Fujara: 'fujara', kontrabas: 'kontrabas', triangel: 'triangel', klavír: 'klavir', akordeón: 'heligonka', gajdy: 'gajdy', cimbal: 'cimbal' },
  'ms-hudba': { Bubon: 'bubon', Triangel: 'triangel', Paličky: 'drievka', Metalofón: 'metalofon', Tamburína: 'tamburina', Zvonček: 'zvoncek', tlieskanie: 'tlesk' },
  'noty-rytmus': { 'Celá nota': 'cela', 'Polová nota': 'polova', 'Štvrťová nota': 'stvrtova', 'Dve osminové': 'osminova', Pomlčka: 'pomlcka', 'Taktová čiara': 'takt', Tlieskanie: 'tlieskanie' },
  'dynamika-tempo': { Pianissimo: 'pp', Crescendo: 'cresc', Fortissimo: 'ff', Metronóm: 'metronom' },
  'ms-mladata': { krava: ono('Bú, bú!'), sliepka: ono('Kot, kot, kotkodák!'), ovca: ono('Bé, bé!'), sviňa: ono('Kvik, kvik!'), kuriatko: ono('Pí, pí, pí!'), jahniatko: ono('Bé, bé!'), prasiatko: ono('Kvik, kvik!'), teliatko: ono('Bú!') },
  'ms-les': { Sova: 'sova' },
  zmysly: { 'Sluch: uši': 'vtak' },
};
