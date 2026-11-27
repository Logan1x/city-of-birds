// Content and hand-drawn paper-cut artwork for the /birds-of-udaipur diary.
// Bird names, scientific names and locations come from the community's own
// observations; the illustrations are original SVG drawings made for this site.
// Each bird keeps its real proportions and silhouette, with caricatured colour.

export type BirdModel = 'robin' | 'dove' | 'beeeater' | 'kingfisher' | 'coucal' | 'myna' | 'stilt' | 'lapwing' | 'cormorant' | 'grebe' | 'starling' | 'kite' | 'swamphen' | 'bulbul';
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
  localName: string;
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
const ellipse = (cx: number, cy: number, rx: number, ry: number, color: string, rotate = 0) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rotate} ${cx} ${cy})" fill="${color}" ${stroke}/>`;
const legs = (d: string, color: string, width = 4.5) =>
  `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${width + 3}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
// Totipalmate foot: all four toes joined by a web, as on a cormorant.
const webFoot = (x: number, y: number, color: string) =>
  `<path d="M${x} ${y} L${x + 15} ${y + 4} Q${x + 12} ${y + 10} ${x + 7} ${y + 11} Q${x + 1} ${y + 11} ${x - 3} ${y + 7} Z" fill="${color}" ${stroke}/>` +
  `<path d="M${x} ${y} L${x + 15} ${y + 4} M${x} ${y} L${x + 7} ${y + 11} M${x} ${y} L${x - 3} ${y + 7}" fill="none" stroke="${ink}" stroke-width="1.3" stroke-linecap="round"/>`;
const eye = (cx: number, cy: number, color = ink, r = 4) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/>` +
  (color === ink ? '' : `<circle cx="${cx}" cy="${cy}" r="${r * 0.46}" fill="${ink}"/>`) +
  `<circle cx="${cx + r * 0.32}" cy="${cy - r * 0.32}" r="${r * 0.3}" fill="#fff8eb"/>`;

// A bill is two mandibles meeting along the gape line. The line is pale so it
// still reads on the near-black bills as well as the red and orange ones.
const beak = (d: string, color: string, gape: string) =>
  `<path d="${d}" fill="${color}" ${stroke}/>` +
  `<path d="${gape}" fill="none" stroke="#fff8eb" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round"/>`;

// A few feather separations, following the wing's sweep. The stroke flips to a
// pale tone on dark wings and to ink on pale ones, so it works on every bird
// without a second palette entry.
const feathers = (d: string, color: string) => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16));
  const dark = 0.299 * r + 0.587 * g + 0.114 * b < 120;
  return `<path d="${d}" fill="none" stroke="${dark ? '#fff8eb' : ink}" stroke-opacity="${dark ? 0.22 : 0.28}" stroke-width="1.6" stroke-linecap="round"/>`;
};

// One continuous outline for head, neck and body. An optional head patch paints
// a second colour inside that same silhouette before the outline is stroked.
const silhouette = (d: string, a: BirdArt, headD?: string) =>
  `<path d="${d}" fill="${a.body}"/>` +
  (headD ? `<path d="${headD}" fill="${a.head ?? a.body}"/>` : '') +
  `<path d="${d}" fill="none" ${stroke}/>`;

// Each drawing shares the same 270 × 260 paper tile, so the cut-outs stay a
// consistent size on the page while their shapes follow the real birds.
function bodySvg(a: BirdArt): string {
  switch (a.model) {
    // Small slim passerine: upright stance, chestnut belly, long cocked tail.
    case 'robin':
      return `
        ${fill('M84 164 C54 158 26 172 4 198 C36 194 64 182 92 172 Z', a.wing)}
        ${feathers('M22 186 C36 181 52 176 74 170 M14 193 C28 188 44 183 66 177', a.wing)}
        ${silhouette('M92 158 C88 142 94 128 106 122 C114 117 122 116 128 118 C132 106 144 99 155 104 C166 109 169 121 162 131 C158 137 152 139 146 140 C158 149 162 162 158 175 C152 191 132 198 114 194 C98 190 92 176 92 158 Z', a)}
        ${fill('M98 152 C110 144 132 146 140 158 C146 176 130 194 112 194 C100 190 94 176 96 162 Z', a.belly ?? '#b44b2f')}
        ${ellipse(116, 146, 14, 5, a.accent ?? '#fff4dd', -24)}
        ${beak('M162 109 C172 111 183 114 191 117 C183 119 172 121 163 124 Z', a.beak, 'M164 117 C174 117 184 117 189 117')}
        ${legs('M104 196 L100 212 M100 212 L90 218 M100 212 L110 218 M138 194 L142 210 M142 210 L132 216 M142 210 L152 216', a.legs, 4)}
        ${eye(155, 108)}`;

    // Laughing dove: slender dove with a long tapered tail and spotted collar.
    case 'dove':
      return `
        ${fill('M74 156 C44 156 20 172 6 198 C40 192 68 178 94 168 Z', a.wing)}
        ${silhouette('M72 148 C68 128 84 112 104 108 C116 104 126 104 134 108 C142 96 158 92 168 100 C178 108 180 122 170 132 C164 138 158 140 152 142 C166 150 172 164 168 176 C162 192 142 200 120 198 C98 196 82 184 76 168 C74 160 72 154 72 148 Z', a, 'M136 110 C142 98 156 94 166 102 C174 110 174 122 166 130 C158 136 146 134 140 128 C134 122 132 116 136 110 Z')}
        ${fill('M150 128 C158 146 150 168 128 178 C110 186 86 182 68 172 C92 170 116 162 130 148 C138 140 144 134 150 128 Z', a.wing)}
        ${feathers('M142 140 C124 154 104 162 84 168 M138 152 C122 164 104 172 88 176', a.wing)}
        <g fill="${a.accent ?? '#372a28'}"><circle cx="140" cy="126" r="2.6"/><circle cx="148" cy="130" r="2.6"/><circle cx="156" cy="132" r="2.6"/><circle cx="164" cy="130" r="2.6"/><circle cx="171" cy="125" r="2.6"/></g>
        ${beak('M169 113 C180 115 191 118 200 120 C191 122 180 124 170 126 Z', a.beak, 'M171 120 C181 120 191 120 198 120')}
        ${legs('M108 180 L104 210 M104 210 L96 216 M104 210 L112 216 M140 178 L144 208 M144 208 L136 214 M144 208 L152 214', a.legs, 4)}
        ${eye(162, 110)}`;

    // Green bee-eater: streamlined body, long pointed wings and tail streamers.
    case 'beeeater':
      return `
        ${fill('M88 164 C60 176 34 198 14 226 C44 210 72 188 96 172 Z', a.wing)}
        ${fill('M98 168 C78 184 58 206 42 232 C70 214 92 192 108 176 Z', a.wing)}
        ${silhouette('M88 150 C84 134 92 122 108 118 C120 112 132 112 140 116 C148 104 162 100 170 108 C178 116 176 130 166 136 C160 140 154 142 148 144 C160 152 164 164 160 176 C154 190 134 196 114 192 C96 188 88 172 88 150 Z', a, 'M146 114 C150 104 162 102 169 110 C176 117 174 128 165 134 C158 138 150 134 147 128 C144 122 143 118 146 114 Z')}
        ${fill('M156 130 C160 150 146 172 118 184 C96 192 70 188 52 180 C82 176 112 166 128 150 C138 140 150 136 156 130 Z', a.wing)}
        ${feathers('M146 140 C128 154 108 164 88 170 M140 154 C124 166 106 174 90 178', a.wing)}
        ${fill('M152 106 Q163 108 178 116 L176 124 Q164 117 151 112 Z', a.accent ?? '#273a46')}
        ${beak('M174 114 C198 118 218 126 232 136 C212 134 192 126 174 122 Z', a.beak, 'M176 119 C197 123 216 129 229 135')}
        ${legs('M116 184 L112 198 M142 182 L146 196', a.legs, 3)}
        ${eye(160, 112, a.eye ?? '#f7f3e7', 3.4)}`;

    // White-throated kingfisher: oversized head, short body and tail, dagger bill.
    case 'kingfisher':
      return `
        ${fill('M78 166 C54 172 36 184 28 198 C52 194 74 184 96 176 Z', a.wing)}
        ${silhouette('M80 152 C76 130 92 116 112 112 C124 106 138 106 148 112 C156 96 178 88 196 96 C212 104 216 124 206 136 C200 144 190 148 182 150 C196 160 200 176 190 190 C178 206 144 208 118 198 C96 190 84 174 80 152 Z', a, 'M154 116 C158 96 180 90 196 98 C210 106 212 124 202 134 C192 142 174 140 164 130 C156 124 152 120 154 116 Z')}
        ${fill('M178 138 C190 146 204 144 210 134 C212 156 190 166 174 154 Z', a.accent ?? '#fff4e0')}
        ${fill('M158 130 C164 150 152 172 126 182 C106 190 82 186 64 176 C92 174 116 166 130 150 C140 140 150 136 158 130 Z', a.wing)}
        ${feathers('M150 142 C132 158 112 168 88 174 M144 156 C128 170 110 178 92 182', a.wing)}
        ${beak('M206 110 L252 120 L206 128 Z', a.beak, 'M208 120 L249 120')}
        ${legs('M116 196 L112 212 M144 194 L148 210', a.legs, 4)}
        ${eye(190, 112)}`;

    // Greater coucal: heavy body, short neck and a very long broad tail.
    case 'coucal':
      return `
        ${fill('M72 162 C44 166 22 190 8 222 C46 206 76 186 102 174 Z', a.body)}
        ${silhouette('M74 150 C70 128 90 110 114 108 C126 102 140 102 150 108 C158 94 178 90 190 100 C202 110 198 128 186 136 C176 142 168 142 160 144 C176 154 180 170 168 184 C154 200 124 204 102 194 C84 186 76 170 74 150 Z', a)}
        ${fill('M160 128 C168 148 156 172 128 184 C108 192 82 188 62 178 C92 176 118 168 134 150 C144 140 154 134 160 128 Z', a.wing)}
        ${feathers('M152 140 C134 158 114 168 90 176 M146 154 C130 170 112 178 94 182', a.wing)}
        ${beak('M189 111 C198 113 209 115 218 118 C209 119 198 121 190 124 Z', a.beak, 'M191 118 C200 118 209 118 216 118')}
        ${legs('M106 192 L102 218 M102 218 L92 224 M102 218 L112 224 M144 190 L148 216 M148 216 L138 222 M148 216 L158 222', a.legs, 5)}
        ${eye(180, 110, a.eye ?? ink)}`;

    // Bank myna: compact myna, dark cap, orange bill and bare orange eye patch.
    case 'myna':
      return `
        ${fill('M80 164 C58 168 42 180 36 194 C58 190 76 180 94 174 Z', a.wing)}
        ${silhouette('M80 150 C76 130 94 114 116 112 C128 106 142 106 152 112 C160 98 178 94 188 104 C198 114 194 130 182 138 C174 143 166 144 160 146 C174 156 178 170 168 182 C156 196 128 200 108 192 C92 185 84 168 80 150 Z', a, 'M150 116 C154 100 174 96 186 106 C196 114 194 128 184 136 C176 142 164 140 156 134 C150 128 148 122 150 116 Z')}
        ${ellipse(184, 110, 10, 8, a.accent ?? '#e3912b')}
        ${fill('M156 130 C164 150 152 172 124 182 C104 190 80 186 62 176 C90 174 116 166 130 150 C140 140 148 136 156 130 Z', a.wing)}
        ${feathers('M148 142 C130 158 110 168 86 174 M142 156 C126 170 108 178 90 182', a.wing)}
        ${beak('M189 107 C199 109 210 112 220 116 C210 118 199 121 190 123 Z', a.beak, 'M191 115 C201 115 211 116 218 116')}
        ${legs('M110 190 L106 212 M106 212 L96 218 M106 212 L116 218 M144 188 L148 210 M148 210 L138 216 M148 210 L158 216', a.legs, 4)}
        ${eye(184, 110, ink, 3.4)}`;

    // Black-winged stilt: tiny body, needle bill and extremely long pink legs.
    case 'stilt':
      return `
        ${silhouette('M96 140 C92 124 104 112 120 110 C132 104 144 106 152 112 C160 98 172 74 188 64 C200 56 214 60 214 74 C214 88 200 96 188 102 C178 110 172 124 168 138 C162 154 140 160 120 154 C102 148 96 146 96 140 Z', a, 'M188 66 C198 58 212 62 212 74 C212 86 200 94 188 98 C182 92 180 82 182 74 C183 70 185 68 188 66 Z')}
        ${fill('M154 126 C156 136 146 144 128 148 C112 152 92 150 78 146 C96 142 116 138 130 132 C138 130 148 128 154 126 Z', a.wing)}
        ${feathers('M144 133 C128 139 110 143 92 145 M136 140 C122 145 106 148 90 149', a.wing)}
        ${beak('M212 68 L250 74 L212 80 Z', a.beak, 'M214 74 L248 74')}
        ${legs('M112 152 L101 194 L104 238 M104 238 L92 244 M104 238 L116 244 M142 150 L153 192 L150 236 M150 236 L138 242 M150 236 L162 242', a.legs, 3.4)}
        ${eye(204, 70, a.eye ?? '#f7f3e7', 3.2)}`;

    // Little cormorant: duck-shaped body, kinked S-neck and a hooked tip.
    case 'cormorant':
      return `
        ${silhouette('M94 164 C88 146 100 134 116 132 C132 130 144 138 150 150 C160 128 172 106 188 94 C200 86 214 88 218 100 C224 114 212 124 200 126 C190 128 182 138 176 152 C170 168 152 178 130 176 C112 174 98 172 94 164 Z', a)}
        ${legs('M112 176 L110 204 M148 174 L150 202', a.legs, 4)}
        ${webFoot(110, 204, a.legs)}
        ${webFoot(150, 202, a.legs)}
        ${fill('M164 150 C170 168 158 186 134 192 C114 196 90 192 72 182 C102 182 128 174 142 160 C150 154 158 152 164 150 Z', a.wing)}
        ${feathers('M156 162 C138 178 118 186 96 190 M150 174 C136 186 120 192 100 194', a.wing)}
        ${beak('M217 99 C229 97 239 102 242 109 C244 113 243 118 239 121 C241 116 239 112 235 110 C229 107 222 106 217 108 Z', a.beak, 'M218 104 C226 107 232 110 236 113')}
        ${eye(210, 98, a.eye ?? ink)}`;

    // Little grebe: tiny round diving bird with a short bill and cheek patch.
    case 'grebe':
      return `
        ${silhouette('M84 158 C80 140 94 126 112 124 C124 118 136 118 146 122 C152 110 166 106 176 114 C186 122 184 136 172 142 C180 150 184 162 176 172 C164 186 136 190 114 184 C98 178 86 170 84 158 Z', a, 'M150 122 C154 110 168 108 176 116 C184 124 182 136 172 140 C164 144 154 140 150 134 C147 130 148 126 150 122 Z')}
        ${fill('M164 126 C172 124 178 128 176 136 C170 140 162 136 160 130 Z', a.accent ?? '#e8c68c')}
        ${fill('M154 140 C160 158 148 176 124 182 C104 186 82 180 68 172 C96 172 120 166 134 154 C142 148 150 144 154 140 Z', a.wing)}
        ${feathers('M146 150 C130 164 110 174 90 178 M140 162 C124 174 106 180 88 182', a.wing)}
        ${beak('M180 124 L206 130 L180 136 Z', a.beak, 'M182 130 L204 130')}
        ${legs('M146 186 L144 203 M144 203 Q136 205 131 211 M144 203 L143 212 M144 203 Q151 206 155 211 M166 182 L170 199 M170 199 Q162 201 157 207 M170 199 L169 208 M170 199 Q177 202 181 207', a.legs, 3.6)}
        ${eye(168, 124)}`;

    // Rosy starling: compact starling with a short pointed crest.
    case 'starling':
      return `
        ${fill('M80 162 C58 166 42 178 36 192 C58 188 76 178 94 172 Z', a.wing)}
        ${silhouette('M80 152 C76 132 94 116 116 114 C128 108 142 108 152 114 C160 100 178 96 188 106 C198 116 194 132 182 140 C174 145 166 146 160 148 C174 158 178 172 168 184 C156 198 128 202 108 194 C92 187 84 170 80 152 Z', a, 'M150 118 C154 102 174 98 185 108 C194 117 191 131 181 138 C173 143 161 141 154 134 C149 128 148 123 150 118 Z')}
        ${fill('M165 94 Q168 86 172 85 Q175 88 174 93 Q178 89 181 92 Q179 98 173 100 Z', a.head ?? '#1e1b28')}
        ${fill('M156 130 C162 150 150 170 124 180 C104 188 80 184 62 174 C90 172 114 164 128 150 C138 140 148 136 156 130 Z', a.wing)}
        ${feathers('M148 142 C130 158 110 168 86 174 M142 156 C126 170 108 178 90 182', a.wing)}
        ${beak('M189 109 C199 111 210 114 218 117 C210 119 199 122 190 124 Z', a.beak, 'M191 116 C200 116 208 117 215 117')}
        ${legs('M110 188 L106 210 M106 210 L96 216 M106 210 L116 216 M142 186 L146 208 M146 208 L136 214 M146 208 L156 214', a.legs, 4)}
        ${eye(180, 110)}`;

    // Black kite: broad wings, small head and a clearly forked tail.
    case 'kite':
      return `
        ${fill('M96 118 C60 94 26 86 4 98 C34 110 56 130 74 154 C88 170 104 158 108 142 Z', a.wing)}
        ${feathers('M88 124 C64 110 40 102 20 104 M88 134 C66 122 44 114 26 112', a.wing)}
        ${fill('M150 118 C186 98 216 94 240 106 C214 118 194 138 178 158 C164 172 150 160 144 144 Z', a.wing)}
        ${feathers('M158 126 C182 112 206 104 226 108 M158 136 C178 124 196 118 212 117', a.wing)}
        ${fill('M90 166 C66 184 48 202 30 224 C54 216 74 202 88 188 C80 208 76 224 74 238 C94 218 112 196 124 174 Z', a.wing)}
        ${silhouette('M96 150 C92 134 104 120 122 116 C132 110 144 110 152 116 C160 102 176 98 186 108 C196 118 192 132 180 140 C174 145 166 146 160 148 C172 158 176 172 166 184 C152 200 124 204 106 194 C94 186 96 166 96 150 Z', a, 'M150 118 C154 104 172 100 183 110 C192 118 189 132 179 138 C171 143 161 141 154 134 C149 128 148 123 150 118 Z')}
        ${beak('M185 108 C197 105 208 110 214 118 C215 121 214 125 212 126 C209 126 207 122 206 120 L186 122 Z', a.beak, 'M186 117 C194 118 199 118 203 119')}
        ${legs('M112 194 L106 210 M106 210 L96 216 M106 210 L116 216 M146 192 L152 208 M152 208 L142 214 M152 208 L162 214', a.legs, 4)}
        ${eye(176, 112, a.eye ?? ink)}`;

    // Gray-headed swamphen: bulky rail with a thick red bill and strong legs.
    case 'swamphen':
      return `
        ${fill('M70 166 C48 170 34 182 26 196 C52 192 72 184 94 176 Z', a.wing)}
        ${silhouette('M68 154 C64 130 84 110 112 106 C126 100 142 100 154 106 C162 94 184 90 196 102 C208 114 202 134 188 142 C180 147 172 148 164 150 C180 162 184 178 172 192 C156 210 122 212 98 200 C80 190 70 174 68 154 Z', a, 'M152 110 C156 96 178 92 190 102 C200 111 197 126 186 134 C178 140 165 138 158 131 C152 125 150 116 152 110 Z')}
        ${beak('M198 103 C213 100 231 106 243 115 C245 118 244 124 240 126 C237 126 234 123 232 121 L198 128 Z', a.beak, 'M199 120 C211 121 221 121 229 121')}
        <path d="M201 104 C199 100 194 98 190 98 C186 98 184 101 186 104 C188 106 194 108 201 108 Z" fill="${a.beak}"/>
        ${fill('M166 130 C174 150 162 174 132 186 C110 194 82 188 62 178 C94 176 122 168 138 150 C148 140 160 134 166 130 Z', a.wing)}
        ${feathers('M158 144 C138 162 116 172 90 178 M152 158 C134 174 114 182 94 186', a.wing)}
        ${legs('M108 194 L100 228 M100 228 L80 236 M100 228 L96 242 M100 228 L116 234 M148 192 L156 226 M156 226 L138 234 M156 226 L152 240 M156 226 L176 234', a.legs, 5.5)}
        ${eye(190, 112, a.eye ?? ink)}`;

    // Red-vented bulbul: slim passerine with a dark head, white rump and red vent.
    case 'bulbul':
      return `
        ${fill('M100 170 C78 180 56 196 38 218 C64 208 88 194 110 182 Z', a.wing)}
        ${feathers('M92 182 C72 193 54 205 42 216 M84 192 C68 201 54 211 44 218', a.wing)}
        ${silhouette('M96 160 C92 140 106 124 126 120 C140 116 152 118 162 122 C170 108 186 104 198 112 C210 120 210 136 200 144 C194 149 186 151 180 152 C190 162 192 176 182 188 C168 204 136 208 114 198 C100 192 96 176 96 160 Z', a, 'M170 112 C174 100 188 98 197 106 C206 114 206 128 198 138 C190 146 178 144 172 136 C168 130 168 118 170 112 Z')}
        ${fill('M168 108 Q170 96 180 90 Q182 100 178 108 Z', a.head ?? ink)}
        ${fill('M118 176 C138 190 166 186 180 174 C178 192 154 202 130 198 C114 194 108 186 118 176 Z', a.belly ?? '#c39a7c')}
        ${fill('M160 138 C166 158 154 180 126 190 C106 198 82 194 64 184 C94 182 120 174 134 158 C144 148 154 142 160 138 Z', a.wing)}
        ${feathers('M152 148 C134 164 114 174 90 180 M146 162 C130 176 112 184 94 188', a.wing)}
        ${ellipse(96, 178, 6, 4.5, '#f7f3e7', -35)}
        ${ellipse(103, 193, 7, 4.5, a.accent ?? '#c8402f', -30)}
        ${beak('M200 120 C210 120 220 124 226 128 C218 130 208 130 200 129 Z', a.beak, 'M202 126 C211 126 219 127 224 128')}
        ${legs('M124 198 L120 220 M120 220 L110 226 M120 220 L130 226 M158 196 L162 218 M162 218 L152 224 M162 218 L172 224', a.legs, 4)}
        ${eye(192, 116)}`;

    // Red-wattled lapwing: upright wader with a black breast, red bill and long yellow legs.
    case 'lapwing':
      return `
        ${fill('M94 168 C70 176 50 190 36 208 C62 198 84 186 102 176 Z', a.wing)}
        ${silhouette('M92 158 C88 138 104 122 126 118 C140 114 152 114 162 118 C170 104 186 100 198 108 C210 116 210 132 200 140 C194 145 186 146 180 148 C192 158 196 172 186 184 C172 200 140 204 116 194 C100 186 96 172 92 158 Z', a, 'M168 110 C172 98 188 96 197 104 C206 112 206 128 197 138 C190 145 178 143 172 135 C166 127 166 118 168 110 Z')}
        ${fill('M170 128 C184 138 190 158 184 176 C176 192 154 198 132 194 C150 184 160 168 162 150 C164 140 166 132 170 128 Z', a.head ?? ink)}
        ${fill('M120 180 C140 192 166 188 180 176 C180 192 158 204 132 202 C116 200 110 192 120 180 Z', a.belly ?? '#f7f3e7')}
        ${fill('M160 138 C166 158 154 180 126 190 C106 198 82 194 64 184 C94 182 120 174 134 158 C144 148 154 142 160 138 Z', a.wing)}
        ${feathers('M152 148 C134 164 114 174 90 180 M146 162 C130 176 112 184 94 188', a.wing)}
        ${fill('M174 118 C184 124 188 138 186 150 L178 150 C180 138 177 128 169 122 Z', '#f7f3e7')}
        ${ellipse(196, 116, 4, 6, '#d44530')}
        ${beak('M200 114 L236 120 L200 127 Z', a.beak, 'M202 120 L232 120')}
        ${fill('M228 118 L236 120 L228 123 Z', ink)}
        ${legs('M122 196 L110 236 M110 236 L98 242 M110 236 L122 242 M160 194 L168 234 M168 234 L156 240 M168 234 L180 240', a.legs, 4)}
        ${eye(192, 112, a.eye ?? ink)}`;
  }
}

// Each drawing sits a little off-centre in its shared tile (long tails pull
// left, bills push right). Shift it so the bird itself, not the tile, is centred.
const birdCentering: Record<BirdModel, number> = {
  robin: 38,
  dove: 32,
  beeeater: 12,
  kingfisher: -5,
  coucal: 22,
  myna: 7,
  stilt: -29,
  lapwing: -1,
  cormorant: -22,
  grebe: -2,
  starling: 8,
  kite: 13,
  swamphen: 0,
  bulbul: 3,
};

export function birdSvg(art: BirdArt): string {
  const shift = birdCentering[art.model];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 270 260" role="presentation" preserveAspectRatio="xMidYMid meet"><g transform="translate(${shift} 0)">${bodySvg(art)}</g></svg>`;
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
    // Rows stay inside the tile and repeat at even spacing, so the last row
    // and the first row of the next tile are one gap apart. A row sitting on
    // the tile edge gets clipped and leaves a visible band across the paper.
    waves: [12, 42, 72, 102].map(y =>
      `<path d="M-10 ${y} q15-12 30 0 t30 0 t30 0 t30 0 t30 0" fill="none" stroke="${motifAccent}" stroke-width="7" stroke-linecap="round"/>`).join(''),
    lattice: `${[0, 60, 120].map(x => [0, 60, 120].map(y => `<path d="M${x + 30} ${y} L${x + 60} ${y + 30} L${x + 30} ${y + 60} L${x} ${y + 30} Z" fill="none" stroke="${motifAccent}" stroke-width="5"/>`).join('')).join('')}`,
  };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" fill="${paper}"/>${motifs[pattern]}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export const diaryBirds: DiaryBird[] = [
  {
    name: 'Indian Robin',
    localName: 'कलचुरी',
    scientificName: 'Copsychus fulicatus',
    where: 'Jungle Safari Park',
    note: 'Small, slim bird. Dark body with a red-brown belly and a tail it flicks up.',
    paper: '#e84393', motif: '#8b1b5a', motifAccent: '#ff9ec4', pattern: 'roses',
    art: { model: 'robin', body: '#2a2533', head: '#2a2533', belly: '#b44b2f', wing: '#2a2533', beak: '#2a2533', legs: '#393343', accent: '#fff4dd' },
  },
  {
    name: 'Laughing Dove',
    localName: 'छोटा फाख्ता',
    scientificName: 'Spilopelia senegalensis',
    where: 'Jungle Safari Park',
    note: 'Small brown dove with black spots on its neck. Its soft coo repeats in gardens and hedges.',
    paper: '#f3a64b', motif: '#a8551b', motifAccent: '#ffe08a', pattern: 'marigold',
    art: { model: 'dove', body: '#c78d68', head: '#d9a885', wing: '#a5684c', beak: '#4c3b37', legs: '#b05e45', accent: '#3a2a28' },
  },
  {
    name: 'Red-vented Bulbul',
    localName: 'गुलदुम बुलबुल',
    scientificName: 'Pycnonotus cafer',
    where: 'Gulab Bagh · Lake Pichola',
    note: 'Black head and brown body. A white patch near the tail and a red patch under it.',
    paper: '#d96b4f', motif: '#7d2f22', motifAccent: '#ffd9a0', pattern: 'leaves',
    art: { model: 'bulbul', body: '#6b4a3a', head: '#211c26', wing: '#573b2f', belly: '#c39a7c', beak: '#1e1b28', legs: '#3b3340', accent: '#c8402f' },
  },
  {
    name: 'Asian Green Bee-eater',
    localName: 'हरा पतरंगा',
    scientificName: 'Merops orientalis',
    where: 'Jungle Safari Park',
    note: 'Green body and long tail feathers. Sits on a perch and flies out to catch insects.',
    paper: '#16a6a0', motif: '#0b5e68', motifAccent: '#b9f0cf', pattern: 'leaves',
    art: { model: 'beeeater', body: '#4cc274', head: '#5bcd82', wing: '#2f9a68', beak: '#26262e', legs: '#4b4a3f', eye: '#f7f3e7', accent: '#273a46' },
  },
  {
    name: 'White-throated Kingfisher',
    localName: 'सफ़ेद छाती किलकिला',
    scientificName: 'Halcyon smyrnensis',
    where: 'Fateh Sagar',
    note: 'Blue body, rusty head and a long red beak. Often sits on wires, far from water.',
    paper: '#f3d34a', motif: '#c26220', motifAccent: '#e8893a', pattern: 'spots',
    art: { model: 'kingfisher', body: '#217fbd', head: '#8d5a42', wing: '#1768a1', beak: '#d44530', legs: '#c04a32', accent: '#fff4e0' },
  },
  {
    name: 'Greater Coucal',
    localName: 'भारद्वाज',
    scientificName: 'Centropus sinensis',
    where: 'Lake Pichola · Gulab Bagh',
    note: 'Long tail, black body and brown wings. Walks through grass and bamboo.',
    paper: '#e24a3e', motif: '#8e2028', motifAccent: '#ffd39b', pattern: 'waves',
    art: { model: 'coucal', body: '#171622', wing: '#904522', beak: '#2d2326', legs: '#39302e', eye: '#c8402f', accent: '#c77a3e' },
  },
  {
    name: 'Bank Myna',
    localName: 'गंगा मैना',
    scientificName: 'Acridotheres ginginianus',
    where: 'Lake Pichola · Nela Talab',
    note: 'Dark bird with an orange beak and orange skin around the eye. Stands on open ground near water.',
    paper: '#7b5bc4', motif: '#3e2a80', motifAccent: '#f2a8dd', pattern: 'lattice',
    art: { model: 'myna', body: '#4b475a', head: '#2f2c3a', wing: '#383344', beak: '#e3912b', legs: '#d68c31', accent: '#e3912b' },
  },
  {
    name: 'Black-winged Stilt',
    localName: 'गजपांव',
    scientificName: 'Himantopus himantopus',
    where: 'Fateh Sagar',
    note: 'Black and white bird on very long pink legs. Uses its thin beak to feed in shallow water.',
    paper: '#2fa9c6', motif: '#116078', motifAccent: '#ffe7a3', pattern: 'waves',
    art: { model: 'stilt', body: '#f7f3e7', head: '#272433', wing: '#292637', beak: '#292637', legs: '#e57b94', eye: '#e0503f' },
  },
  {
    name: 'Red-wattled Lapwing',
    localName: 'टिटहरी',
    scientificName: 'Vanellus indicus',
    where: 'Fateh Sagar · Menar',
    note: 'Black head and chest, white line on the neck, red beak. Calls loudly near open water.',
    paper: '#4f8f6a', motif: '#235c41', motifAccent: '#ffe0a3', pattern: 'lattice',
    art: { model: 'lapwing', body: '#8a6a4f', head: '#1c1a22', wing: '#6d513c', belly: '#f7f3e7', beak: '#d44530', legs: '#d9a13a', accent: '#f7f3e7' },
  },
  {
    name: 'Little Cormorant',
    localName: 'छोटा पनकौवा',
    scientificName: 'Microcarbo niger',
    where: 'Fateh Sagar · Menar',
    note: 'Small dark bird with a short hooked beak. Sits with its wings open to dry.',
    paper: '#ef6a8b', motif: '#a02b52', motifAccent: '#ffd0a8', pattern: 'roses',
    art: { model: 'cormorant', body: '#191a24', wing: '#303143', beak: '#3e3c31', legs: '#4c463a', eye: '#4fb08a' },
  },
  {
    name: 'Little Grebe',
    localName: 'छोटी पनडुब्बी',
    scientificName: 'Tachybaptus ruficollis',
    where: 'Menar',
    note: 'Small round brown bird with a yellow beak. Dives under water when disturbed.',
    paper: '#59b85b', motif: '#266b3a', motifAccent: '#d9f2a4', pattern: 'leaves',
    art: { model: 'grebe', body: '#7b6248', head: '#694e3b', wing: '#917350', beak: '#e2b441', legs: '#5c4b3c', accent: '#e8c68c' },
  },
  {
    name: 'Rosy Starling',
    localName: 'गुलाबी मैना',
    scientificName: 'Pastor roseus',
    where: 'Roop Sagar',
    note: 'Pink body with black head, wings and tail. Comes in noisy groups.',
    paper: '#e0559b', motif: '#8d1f63', motifAccent: '#ffd166', pattern: 'marigold',
    art: { model: 'starling', body: '#dd8da6', head: '#1e1b28', wing: '#c4718d', beak: '#2a232b', legs: '#3a3038' },
  },
  {
    name: 'Black Kite',
    localName: 'चील',
    scientificName: 'Milvus migrans',
    where: 'Lake Pichola · Gulab Bagh',
    note: 'Big bird with wide wings and a forked tail. Circles over the city and calls often.',
    paper: '#f07a36', motif: '#a13e1c', motifAccent: '#ffe0a3', pattern: 'lattice',
    art: { model: 'kite', body: '#5b4635', head: '#8c7860', wing: '#473629', beak: '#d9a13a', legs: '#d9a13a', eye: '#e9d08a' },
  },
  {
    name: 'Gray-headed Swamphen',
    localName: 'जामुनी जलमुर्गी',
    scientificName: 'Porphyrio poliocephalus',
    where: 'Udaan Park',
    note: 'Large purple bird with a red beak and long red legs. Stays in reeds and at the water edge.',
    paper: '#4f77d8', motif: '#233989', motifAccent: '#a8e3ff', pattern: 'spots',
    art: { model: 'swamphen', body: '#4d51a8', head: '#6268bd', wing: '#3c4089', beak: '#e14a42', legs: '#e14a42', eye: '#d34a3a' },
  },
];
