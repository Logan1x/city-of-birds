// Content and hand-drawn paper-cut artwork for the /birds-of-udaipur diary.
// Bird names, scientific names and locations come from the community's own
// observations; the illustrations are original SVG drawings made for this site.
// Each bird keeps its real proportions and silhouette, with caricatured colour.

export type BirdModel = 'robin' | 'dove' | 'beeeater' | 'kingfisher' | 'coucal' | 'myna' | 'stilt' | 'cormorant' | 'grebe' | 'starling' | 'kite' | 'swamphen';
export type PaperPattern = 'roses' | 'marigold' | 'leaves' | 'spots' | 'waves' | 'lattice';

export interface BirdArt {
  model: BirdModel;
  body: string;
  head?: string;
  wing: string;
  belly?: string;
  beak: string;
  legs: string;
  eye?: string;
  accent?: string;
}

export interface DiaryBird {
  name: string;
  scientificName: string;
  where: string;
  note: string;
  paper: string;
  motif: string;
  motifAccent: string;
  pattern: PaperPattern;
  art: BirdArt;
}

const ink = '#262238';
const stroke = `stroke="${ink}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"`;
const fill = (d: string, color: string) => `<path d="${d}" fill="${color}" ${stroke}/>`;
const circle = (cx: number, cy: number, r: number, color: string) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" ${stroke}/>`;
const ellipse = (cx: number, cy: number, rx: number, ry: number, color: string, rotate = 0) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rotate} ${cx} ${cy})" fill="${color}" ${stroke}/>`;
const legs = (d: string, color: string, width = 4.5) =>
  `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${width + 3}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const eye = (cx: number, cy: number, color = ink, r = 4) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/><circle cx="${cx + 1.3}" cy="${cy - 1.3}" r="1.2" fill="#fff8eb"/>`;

// Each drawing shares the same 270 × 260 paper tile, so the cut-outs stay a
// consistent size on the page while their shapes follow the real birds.
function bodySvg(a: BirdArt): string {
  switch (a.model) {
    // Small slim passerine: upright stance, chestnut belly, long cocked tail.
    case 'robin':
      return `
        ${fill('M80 152 C50 144 24 154 4 184 C38 178 66 166 92 160 Z', a.wing)}
        ${fill('M78 118 C88 102 110 98 128 108 C144 118 148 140 138 160 C128 180 104 188 86 176 C72 166 68 140 78 118 Z', a.body)}
        ${fill('M94 138 C110 128 132 136 137 154 C134 174 108 184 91 172 C84 162 85 148 94 138 Z', a.belly ?? '#b44b2f')}
        ${circle(148, 92, 23, a.head ?? a.body)}
        ${ellipse(106, 144, 13, 9, a.accent ?? '#fff4dd', -16)}
        ${fill('M169 88 L200 94 L169 101 Z', a.beak)}
        ${legs('M104 176 L100 216 M100 216 L90 222 M100 216 L110 222 M128 178 L132 214 M132 214 L122 220 M132 214 L142 220', a.legs, 4)}
        ${eye(156, 88)}`;

    // Laughing dove: slender dove with a long tapered tail and spotted collar.
    case 'dove':
      return `
        ${fill('M66 152 C36 150 14 168 4 196 C38 190 66 174 92 162 Z', a.wing)}
        ${ellipse(116, 146, 59, 39, a.body, -7)}
        ${fill('M150 122 C162 112 178 100 186 100 C194 102 196 116 188 128 L162 148 Z', a.head ?? a.body)}
        ${circle(182, 99, 24, a.head ?? a.body)}
        ${fill('M84 128 C114 120 144 134 152 156 C144 176 112 182 88 168 C80 158 78 138 84 128 Z', a.wing)}
        ${fill('M204 97 L232 102 L204 109 Z', a.beak)}
        <g fill="${a.accent ?? '#372a28'}"><circle cx="161" cy="116" r="3"/><circle cx="170" cy="121" r="3"/><circle cx="179" cy="123" r="3"/><circle cx="188" cy="121" r="3"/><circle cx="196" cy="116" r="3"/></g>
        ${legs('M108 180 L104 210 M104 210 L96 216 M104 210 L112 216 M140 178 L144 208 M144 208 L136 214 M144 208 L152 214', a.legs, 4)}
        ${eye(190, 95)}`;

    // Green bee-eater: streamlined body, long pointed wings and tail streamers.
    case 'beeeater':
      return `
        ${fill('M84 154 C58 162 34 184 16 214 C44 202 72 182 96 166 Z', a.wing)}
        ${fill('M96 160 C78 176 58 198 44 226 C72 208 96 186 112 170 Z', a.wing)}
        ${ellipse(122, 144, 52, 31, a.body, -9)}
        ${circle(176, 106, 19, a.head ?? a.body)}
        ${fill('M92 132 C122 122 154 130 166 148 L64 152 C74 142 82 136 92 132 Z', a.wing)}
        ${fill('M192 102 C214 105 230 113 242 122 C224 122 206 116 191 111 Z', a.beak)}
        ${fill('M166 98 Q182 106 196 100 L194 108 Q180 114 165 106 Z', a.accent ?? '#273a46')}
        ${legs('M116 172 L112 194 M142 170 L146 192', a.legs, 3)}
        ${eye(182, 101, '#f7f3e7', 3.4)}`;

    // White-throated kingfisher: oversized head, short body and tail, dagger bill.
    case 'kingfisher':
      return `
        ${fill('M76 160 C50 164 30 174 18 188 C48 186 72 178 96 170 Z', a.wing)}
        ${ellipse(128, 148, 58, 42, a.body, -4)}
        ${circle(180, 96, 30, a.head ?? '#8d5a42')}
        ${fill('M158 112 C170 120 186 124 198 116 C196 138 172 146 156 134 Z', a.accent ?? '#fff4e0')}
        ${fill('M206 92 L252 100 L206 108 Z', a.beak)}
        ${fill('M92 126 C122 118 154 134 160 158 C152 180 118 184 94 170 C86 158 84 136 92 126 Z', a.wing)}
        ${legs('M116 184 L112 206 M144 184 L148 206', a.legs, 4)}
        ${eye(190, 90)}`;

    // Greater coucal: heavy body, short neck and a very long broad tail.
    case 'coucal':
      return `
        ${fill('M74 158 C42 156 16 180 2 216 C42 202 74 182 100 166 Z', a.body)}
        ${ellipse(120, 146, 62, 44, a.body, -3)}
        ${circle(180, 98, 26, a.head ?? a.body)}
        ${fill('M88 124 C122 114 156 132 164 156 C154 180 118 184 92 170 C84 156 82 136 88 124 Z', a.wing)}
        ${fill('M204 96 L234 102 L204 109 Z', a.beak)}
        ${legs('M108 182 L104 216 M104 216 L94 222 M104 216 L114 222 M144 180 L148 214 M148 214 L138 220 M148 214 L158 220', a.legs, 5)}
        ${eye(189, 93)}`;

    // Bank myna: compact myna, dark cap, orange bill and bare orange eye patch.
    case 'myna':
      return `
        ${fill('M70 160 C44 164 28 178 22 192 C48 188 68 176 90 170 Z', a.wing)}
        ${ellipse(118, 148, 60, 43, a.body, -4)}
        ${circle(176, 98, 27, a.head ?? '#2f2c3a')}
        ${ellipse(184, 94, 11, 9, a.accent ?? '#e3912b')}
        ${fill('M200 96 L230 103 L200 111 Z', a.beak)}
        ${fill('M90 128 C120 120 152 134 158 158 C148 180 116 184 92 170 C84 158 82 138 90 128 Z', a.wing)}
        ${legs('M110 184 L106 212 M106 212 L96 218 M106 212 L116 218 M144 182 L148 210 M148 210 L138 216 M148 210 L158 216', a.legs, 4)}
        ${eye(184, 94, ink, 3.6)}`;

    // Black-winged stilt: tiny body, needle bill and extremely long pink legs.
    case 'stilt':
      return `
        ${fill('M158 130 C170 112 172 84 184 64 C192 52 208 54 210 68 C212 84 198 100 194 126 L178 132 Z', a.body)}
        ${ellipse(122, 128, 50, 26, a.body, -4)}
        ${fill('M88 114 C112 106 142 116 152 134 C138 150 104 152 88 138 Z', a.wing)}
        ${circle(206, 62, 17, a.head ?? '#272433')}
        ${fill('M221 56 L254 62 L221 68 Z', a.beak)}
        ${legs('M108 148 L88 248 M88 248 L76 254 M88 248 L100 254 M140 146 L160 246 M160 246 L148 252 M160 246 L172 252', a.legs, 3.4)}
        ${eye(212, 58, a.eye ?? '#f7f3e7', 3.2)}`;

    // Little cormorant: duck-shaped body, kinked S-neck and a hooked tip.
    case 'cormorant':
      return `
        ${ellipse(126, 162, 70, 39, a.body, -3)}
        ${fill('M158 148 C176 132 176 106 190 88 C200 76 214 80 214 94 C214 110 202 126 198 146 L182 152 Z', a.body)}
        ${circle(206, 88, 18, a.head ?? a.body)}
        ${fill('M220 84 C238 82 244 96 236 108 C230 116 220 110 218 102 Z', a.beak)}
        ${fill('M84 144 C116 136 154 150 166 172 C150 192 110 194 88 178 C80 168 78 152 84 144 Z', a.wing)}
        ${legs('M112 194 L108 214 M144 194 L148 212', a.legs, 4)}
        ${eye(212, 84)}`;

    // Little grebe: tiny round diving bird with a short bill and cheek patch.
    case 'grebe':
      return `
        ${ellipse(122, 154, 58, 39, a.body, -4)}
        ${fill('M160 136 C172 124 174 106 186 100 C196 96 202 106 196 118 C188 132 184 142 176 148 Z', a.body)}
        ${circle(188, 100, 19, a.head ?? '#694e3b')}
        ${fill('M186 112 C194 110 202 114 200 122 C192 126 184 122 182 116 Z', a.accent ?? '#e8c68c')}
        ${fill('M204 98 L228 104 L204 111 Z', a.beak)}
        ${fill('M86 136 C114 128 146 142 154 164 C142 182 108 184 88 172 C80 162 80 144 86 136 Z', a.wing)}
        ${eye(194, 96)}`;

    // Rosy starling: compact starling with a short pointed crest.
    case 'starling':
      return `
        ${fill('M70 160 C46 164 30 176 24 190 C48 186 66 176 88 170 Z', a.wing)}
        ${ellipse(118, 148, 58, 40, a.body, -4)}
        ${circle(176, 98, 24, a.head ?? '#1e1b28')}
        ${fill('M162 80 Q166 64 172 62 Q176 66 177 74 Q182 66 187 70 Q184 82 176 84 Z', a.head ?? '#1e1b28')}
        ${fill('M198 96 L226 102 L198 109 Z', a.beak)}
        ${fill('M88 128 C118 120 150 134 156 158 C146 180 114 182 90 170 C82 158 82 138 88 128 Z', a.wing)}
        ${legs('M110 182 L106 210 M106 210 L96 216 M106 210 L116 216 M142 180 L146 208 M146 208 L136 214 M146 208 L156 214', a.legs, 4)}
        ${eye(184, 94)}`;

    // Black kite: broad wings, small head and a clearly forked tail.
    case 'kite':
      return `
        ${fill('M96 118 C60 94 26 86 4 98 C34 110 56 130 74 154 C88 170 104 158 108 142 Z', a.wing)}
        ${fill('M150 118 C186 98 216 94 240 106 C214 118 194 138 178 158 C164 172 150 160 144 144 Z', a.wing)}
        ${fill('M90 166 C66 184 48 202 30 224 C54 216 74 202 88 188 C80 208 76 224 74 238 C94 218 112 196 124 174 Z', a.wing)}
        ${ellipse(124, 142, 49, 39, a.body, -3)}
        ${circle(174, 96, 21, a.head ?? '#8c7860')}
        ${fill('M192 92 C210 90 218 100 212 112 C206 120 194 114 192 106 Z', a.beak)}
        ${legs('M112 176 L106 206 M106 206 L96 212 M106 206 L116 212 M146 174 L152 204 M152 204 L142 210 M152 204 L162 210', a.legs, 4)}
        ${eye(182, 92)}`;

    // Gray-headed swamphen: bulky rail with a thick red bill and strong legs.
    case 'swamphen':
      return `
        ${fill('M70 160 C46 162 30 174 22 188 C50 186 70 176 94 170 Z', a.wing)}
        ${ellipse(126, 148, 66, 44, a.body, -3)}
        ${circle(186, 96, 22, a.head ?? '#6268bd')}
        ${fill('M204 88 C226 86 240 96 238 108 C236 122 218 124 204 112 Z', a.beak)}
        ${fill('M88 128 C120 118 156 134 166 158 C154 182 118 186 92 172 C82 160 80 140 88 128 Z', a.wing)}
        ${legs('M108 184 L100 232 M100 232 L80 240 M100 232 L96 246 M100 232 L116 238 M148 182 L156 230 M156 230 L138 238 M156 230 L152 244 M156 230 L176 238', a.legs, 5.5)}
        ${eye(194, 92)}`;
  }
}

export function birdSvg(art: BirdArt): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 270 260" role="presentation" preserveAspectRatio="xMidYMid meet">${bodySvg(art)}</svg>`;
}

export function patternUrl(bird: DiaryBird): string {
  const { paper, motif, motifAccent, pattern } = bird;
  const motifs: Record<PaperPattern, string> = {
    roses: [[26, 26], [88, 26], [26, 88], [88, 88]].map(([cx, cy]) =>
      `<g transform="translate(${cx} ${cy})"><circle r="20" fill="${motifAccent}"/><circle r="13" fill="${paper}"/><circle r="6" fill="${motif}"/><path d="M0-24 Q7-17 0-11 Q-7-17 0-24 M0 24 Q7 17 0 11 Q-7 17 0 24 M-24 0 Q-17-7-11 0 Q-17 7-24 0 M24 0 Q17-7 11 0 Q17 7 24 0" fill="${motif}"/></g>`).join(''),
    marigold: [[30, 30], [90, 90]].map(([cx, cy]) =>
      `<g transform="translate(${cx} ${cy})">${Array.from({ length: 8 }, (_, i) => `<ellipse cx="0" cy="-15" rx="6" ry="12" transform="rotate(${i * 45})" fill="${motifAccent}"/>`).join('')}<circle r="8" fill="${motif}"/></g>`).join(''),
    leaves: [[20, 30], [80, 70], [50, 110]].map(([x, y]) =>
      `<path d="M${x} ${y} q22-22 42 0 q-22 22-42 0" fill="${motifAccent}"/><path d="M${x + 2} ${y} q20 0 38 0" stroke="${motif}" stroke-width="2" fill="none"/>`).join(''),
    spots: [[24, 24], [84, 24], [54, 64], [24, 104], [84, 104]].map(([cx, cy]) =>
      `<circle cx="${cx}" cy="${cy}" r="11" fill="${motifAccent}"/><circle cx="${cx}" cy="${cy}" r="4" fill="${motif}"/>`).join(''),
    waves: [12, 48, 84, 120].map(y =>
      `<path d="M-10 ${y} q15-12 30 0 t30 0 t30 0 t30 0 t30 0" fill="none" stroke="${motifAccent}" stroke-width="7" stroke-linecap="round"/>`).join(''),
    lattice: `${[0, 60, 120].map(x => [0, 60, 120].map(y => `<path d="M${x + 30} ${y} L${x + 60} ${y + 30} L${x + 30} ${y + 60} L${x} ${y + 30} Z" fill="none" stroke="${motifAccent}" stroke-width="5"/>`).join('')).join('')}`,
  };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" fill="${paper}"/>${motifs[pattern]}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export const diaryBirds: DiaryBird[] = [
  {
    name: 'Indian Robin',
    scientificName: 'Copsychus fulicatus',
    where: 'Jungle Safari Park',
    note: 'A slim, upright bird on open ground and low shrubs.',
    paper: '#e84393', motif: '#8b1b5a', motifAccent: '#ff9ec4', pattern: 'roses',
    art: { model: 'robin', body: '#2a2533', head: '#2a2533', belly: '#b44b2f', wing: '#2a2533', beak: '#2a2533', legs: '#393343', accent: '#fff4dd' },
  },
  {
    name: 'Laughing Dove',
    scientificName: 'Spilopelia senegalensis',
    where: 'Jungle Safari Park',
    note: 'A soft, familiar coo from trees and hedges around the city.',
    paper: '#f3a64b', motif: '#a8551b', motifAccent: '#ffe08a', pattern: 'marigold',
    art: { model: 'dove', body: '#c78d68', head: '#d9a885', wing: '#a5684c', beak: '#4c3b37', legs: '#b05e45', accent: '#3a2a28' },
  },
  {
    name: 'Asian Green Bee-eater',
    scientificName: 'Merops orientalis',
    where: 'Jungle Safari Park',
    note: 'A flash of green as it sallies after insects from a perch.',
    paper: '#16a6a0', motif: '#0b5e68', motifAccent: '#b9f0cf', pattern: 'leaves',
    art: { model: 'beeeater', body: '#4cc274', head: '#5bcd82', wing: '#2f9a68', beak: '#26262e', legs: '#4b4a3f', eye: '#f7f3e7', accent: '#273a46' },
  },
  {
    name: 'White-throated Kingfisher',
    scientificName: 'Halcyon smyrnensis',
    where: 'Fateh Sagar',
    note: 'Not tied to water — often perches on wires and hunts insects.',
    paper: '#f3d34a', motif: '#c26220', motifAccent: '#e8893a', pattern: 'spots',
    art: { model: 'kingfisher', body: '#217fbd', head: '#8d5a42', wing: '#1768a1', beak: '#d44530', legs: '#c04a32', accent: '#fff4e0' },
  },
  {
    name: 'Greater Coucal',
    scientificName: 'Centropus sinensis',
    where: 'Lake Pichola · Gulab Bagh',
    note: 'A long-tailed cuckoo that slips through tall grass and bamboo.',
    paper: '#e24a3e', motif: '#8e2028', motifAccent: '#ffd39b', pattern: 'waves',
    art: { model: 'coucal', body: '#171622', wing: '#904522', beak: '#2d2326', legs: '#39302e', accent: '#c77a3e' },
  },
  {
    name: 'Bank Myna',
    scientificName: 'Acridotheres ginginianus',
    where: 'Lake Pichola · Nela Talab',
    note: 'A myna of open ground and the edges of water.',
    paper: '#7b5bc4', motif: '#3e2a80', motifAccent: '#f2a8dd', pattern: 'lattice',
    art: { model: 'myna', body: '#4b475a', head: '#2f2c3a', wing: '#383344', beak: '#e3912b', legs: '#d68c31', accent: '#e3912b' },
  },
  {
    name: 'Black-winged Stilt',
    scientificName: 'Himantopus himantopus',
    where: 'Fateh Sagar',
    note: 'Long pink legs make this wader easy to pick out in shallow water.',
    paper: '#2fa9c6', motif: '#116078', motifAccent: '#ffe7a3', pattern: 'waves',
    art: { model: 'stilt', body: '#f7f3e7', head: '#272433', wing: '#292637', beak: '#292637', legs: '#e57b94', eye: '#f7f3e7' },
  },
  {
    name: 'Little Cormorant',
    scientificName: 'Microcarbo niger',
    where: 'Fateh Sagar · Menar',
    note: 'A small dark diver that perches with wings half spread to dry.',
    paper: '#ef6a8b', motif: '#a02b52', motifAccent: '#ffd0a8', pattern: 'roses',
    art: { model: 'cormorant', body: '#191a24', wing: '#303143', beak: '#3e3c31', legs: '#4c463a' },
  },
  {
    name: 'Little Grebe',
    scientificName: 'Tachybaptus ruficollis',
    where: 'Menar',
    note: 'A small diving bird that vanishes underwater when disturbed.',
    paper: '#59b85b', motif: '#266b3a', motifAccent: '#d9f2a4', pattern: 'leaves',
    art: { model: 'grebe', body: '#7b6248', head: '#694e3b', wing: '#917350', beak: '#e2b441', legs: '#5c4b3c', accent: '#e8c68c' },
  },
  {
    name: 'Rosy Starling',
    scientificName: 'Pastor roseus',
    where: 'Roop Sagar',
    note: 'A rosy-pink visitor that gathers in noisy flocks.',
    paper: '#e0559b', motif: '#8d1f63', motifAccent: '#ffd166', pattern: 'marigold',
    art: { model: 'starling', body: '#dd8da6', head: '#1e1b28', wing: '#c4718d', beak: '#2a232b', legs: '#3a3038' },
  },
  {
    name: 'Black Kite',
    scientificName: 'Milvus migrans',
    where: 'Lake Pichola · Gulab Bagh',
    note: 'Broad wings and a forked tail over the city.',
    paper: '#f07a36', motif: '#a13e1c', motifAccent: '#ffe0a3', pattern: 'lattice',
    art: { model: 'kite', body: '#5b4635', head: '#8c7860', wing: '#473629', beak: '#d9a13a', legs: '#d9a13a' },
  },
  {
    name: 'Gray-headed Swamphen',
    scientificName: 'Porphyrio poliocephalus',
    where: 'Udaan Park',
    note: 'A large purple rail with a red beak, keeping to reeds and wetland edges.',
    paper: '#4f77d8', motif: '#233989', motifAccent: '#a8e3ff', pattern: 'spots',
    art: { model: 'swamphen', body: '#4d51a8', head: '#6268bd', wing: '#3c4089', beak: '#e14a42', legs: '#e14a42' },
  },
];
