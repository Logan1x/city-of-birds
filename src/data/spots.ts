import type { ImageMetadata } from 'astro';
import fatehSagar from '../assets/fateh-sagar.webp';
import pichola from '../assets/pichola.webp';
import gulabBagh from '../assets/gulab-bagh.webp';
import menar from '../assets/menar.webp';
import udaanPark from '../assets/udaan-park.webp';
import jungleSafariPark from '../assets/jungle-safari-park.webp';
import nelaTalab from '../assets/nela-talab.webp';
import jogiTalab from '../assets/jogi-talab.webp';
import roopSagar from '../assets/roop-sagar.webp';
import cityPalaceUdaipur from '../assets/city-palace-udaipur.webp';
import indianPondHeron from '../assets/indian-pond-heron-city-palace.webp';
import badiTalab from '../assets/badi-talab.webp';
import udaiSagar from '../assets/udai-sagar.webp';
import bagdarahNaturePark from '../assets/bagdarah-nature-park.webp';
import sajjangarhWildlifeSanctuary from '../assets/sajjangarh-wildlife-sanctuary.webp';
import govardhanSagar from '../assets/govardhan-sagar.webp';
import chirwaVillagePond from '../assets/chirwa-village-pond.webp';
import tajAravaliResort from '../assets/taj-aravali-resort.webp';
import hotelTridentUdaipur from '../assets/hotel-trident-udaipur.webp';
import karniMataWalkingTrail from '../assets/karni-mata-walking-trail.webp';
import mewarBiodiversityPark from '../assets/mewar-biodiversity-park.webp';
import pahadaLake from '../assets/pahada-lake.webp';
import garbageDumpNearIim from '../assets/garbage-dump-near-iim.webp';
import swaroopSagar from '../assets/swaroop-sagar.webp';
import peaceStop from '../assets/peace-stop.webp';
import dudhTalai from '../assets/dudh-talai.webp';
import mohanlalSukhadiaUniversity from '../assets/mohanlal-sukhadia-university.webp';
import sahelionKiBari from '../assets/sahelion-ki-bari.webp';
import kewraReserveForest from '../assets/kewra-reserve-forest.webp';
import purohitKiTalab from '../assets/purohit-ki-talab.webp';
import krishiVigyanKendra from '../assets/krishi-vigyan-kendra.webp';
import prakritiSaadhnaKendra from '../assets/prakriti-saadhna-kendra.webp';
import shilpgram from '../assets/shilpgram.webp';
import fatehGarh from '../assets/fateh-garh.webp';
import sukhadiaScienceCollegeZoology from '../assets/sukhadia-science-college-zoology.webp';
import dilipNiwasHomestay from '../assets/dilip-niwas-homestay.webp';
import royalCemetery from '../assets/royal-cemetery.webp';
import coordinates from './spot-coordinates.json';
import ebirdData from './ebird-hotspots.json';

// Shared with the build-time iNaturalist query so map and radius centres agree.
const centers = coordinates as Record<keyof typeof coordinates, `${number},${number}`>;

export interface Source {
  label: string;
  url: string;
}

export interface PhotoCredit extends Source {
  author: string;
  license: string;
  licenseUrl: string;
}

export type Spot = {
  id: string;
  name: string;
  area: string;
  category: 'lake' | 'woodland';
  habitat: string;
  description: string;
  time: string;
  season: string;
  closure?: string;
  tag?: string;
  image?: ImageMetadata;
  imageAlt?: string;
  imagePosition?: string;
  photo?: PhotoCredit;
  birdPhoto?: PhotoCredit & { image: ImageMetadata; alt: string };
  photoNote?: string;
  mapLabel: string;
  access: string;
  birdNote: string;
  birds: string[];
  sources: Source[];
} & (
  | { mapCoordinates: `${number},${number}`; mapUrl?: never }
  | { mapUrl: string; mapCoordinates?: never }
);

export const heroPhoto: PhotoCredit = {
  label: 'Purple sunbird, Udaipur',
  author: 'Gannu03',
  url: 'https://www.inaturalist.org/observations/213746821',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
};

const memberSpots: Spot[] = [
  {
    id: 'roop-sagar',
    name: 'Roop Sagar',
    area: 'Udaipur · Roop Sagar',
    category: 'lake',
    habitat: 'Lakes & wetlands',
    description: 'A lakeside spot shared by the group. Take your binoculars and spend some time watching the water from the shore.',
    time: 'Daylight, after checking access',
    season: 'Check water & access conditions',
    image: roopSagar,
    imageAlt: 'Roop Sagar lake framed by a palm tree and a brick wall, with buildings and low hills across the water',
    photoNote: 'Photo shared for this guide. Original photographer and reuse licence were not specified.',
    mapUrl: 'https://maps.app.goo.gl/ZnQGr5wXia8hKuvT8',
    mapLabel: 'Roop Sagar',
    access: 'Stay back from wet or unstable banks and respect private land. Ask in the group if you need help with the approach.',
    birds: [],
    birdNote: 'Ask fellow members about recent sightings at Roop Sagar, and share what you spot after your visit.',
    sources: [{ label: 'Roop Sagar · location shared by members', url: 'https://maps.app.goo.gl/ZnQGr5wXia8hKuvT8' }],
  },
  {
    id: 'jungle-safari-park',
    name: 'Jungle Safari Park',
    area: 'Udaipur · Sisarma Road',
    category: 'woodland',
    habitat: 'Parks & wooded areas',
    description: 'A park on Sisarma Road for a morning of birdwatching. Keep to the paths and pause to listen among the trees.',
    time: 'Daylight, after checking access',
    season: 'Check local conditions',
    closure: 'Closed on Sundays',
    image: jungleSafariPark,
    imageAlt: 'A red-roofed open pavilion amid a green lawn and mature trees at Jungle Safari Park, Udaipur',
    imagePosition: '50% 45%',
    photoNote: 'Photo shared for this guide. Original photographer and reuse licence were not specified.',
    mapCoordinates: centers['jungle-safari-park'],
    mapLabel: 'Jungle Safari Park',
    access: 'Closed on Sundays. Keep to marked visitor paths and follow park rules. Ask the group about recent visits if you’re going for the first time.',
    birds: [],
    birdNote: 'Listen for calls before looking through the trees. Fellow members can help with recent sightings and bird identification.',
    sources: [{ label: 'Jungle Safari Park · location shared by members', url: 'https://maps.app.goo.gl/ryLLNqZyx9JKE9dT6' }],
  },
  {
    id: 'udaan-park',
    name: 'Udaan Park',
    area: 'Udaipur · Swaroop Sagar',
    category: 'woodland',
    habitat: 'Parks & wooded areas',
    description: 'A park by Swaroop Sagar for a birding break close to home. Take your time and listen as you walk.',
    time: 'Daylight, after gates open',
    season: 'Check local conditions',
    image: udaanPark,
    imageAlt: 'Colourful bird-shaped decorations suspended over a curved garden path and trees at Udaan Park',
    imagePosition: '50% 28%',
    photoNote: 'Photo shared for this guide. Original photographer and reuse licence were not specified.',
    mapCoordinates: centers['udaan-park'],
    mapLabel: 'Udaan Park',
    access: 'Keep to public visitor areas and give other park users space. Ask fellow members if you need help planning your first visit.',
    birds: [],
    birdNote: 'Watch for free-flying birds around the trees. Share a photo or description in the group if you need help with an identification.',
    sources: [{ label: 'Udaan Park · location shared by members', url: 'https://maps.app.goo.gl/w5t2abxSsSd8yxrR7' }],
  },
  {
    id: 'menar-wetland',
    name: 'Menar Wetland Complex',
    area: 'Menar · outside Udaipur city',
    category: 'lake',
    habitat: 'Lakes & wetlands',
    description: 'Heading farther out with the group? Menar’s wetlands are outside Udaipur, so leave time for the journey and a longer watch by the ponds.',
    time: 'Daylight, after checking access',
    season: 'Winter, sightings vary',
    image: menar,
    imageAlt: 'A Eurasian spoonbill standing in shallow water and wetland vegetation, recorded at Menar Lake by Mathieu Soetens',
    photo: {
      label: 'Eurasian spoonbill at Menar Lake',
      author: 'Mathieu Soetens',
      url: 'https://www.inaturalist.org/observations/262804805',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    },
    mapCoordinates: centers['menar-wetland'],
    mapLabel: 'Menar Wetland Complex',
    access: 'Arrange transport and your return with the group before setting out. Respect village activity and keep well away from nesting and roosting birds.',
    birds: [],
    birdNote: 'Ask members who’ve visited recently about water levels and sightings. Scan from a distance without approaching birds on the banks.',
    sources: [
      { label: 'Menar Wetland Complex · location shared by members', url: 'https://maps.app.goo.gl/UU8dmGQy2oGkmSHP9' },
    ],
  },
  {
    id: 'nela-talab',
    name: 'Nela Talab',
    area: 'Nela · Sector 14',
    category: 'lake',
    habitat: 'Lakes & wetlands',
    description: 'A lakeside walk in Sector 14. Find a safe place on the shore to stop and scan the water with your binoculars.',
    time: 'Daylight, after checking access',
    season: 'Check water & access conditions',
    image: nelaTalab,
    imageAlt: 'A paved lakeside promenade with railings and streetlights beside Nela Talab, with hills and a cloudy sky beyond',
    imagePosition: '50% 65%',
    photoNote: 'Photo shared for this guide. Original photographer and reuse licence were not specified.',
    mapCoordinates: centers['nela-talab'],
    mapLabel: 'Nela Talab',
    access: 'Stay on the paths and back from wet or unstable banks. Avoid entering the water and respect private land along the shore.',
    birds: [],
    birdNote: 'Ask in the group about recent sightings around the lake. Share your own observations after a visit to help the next member heading out.',
    sources: [{ label: 'Nela Talab · location shared by members', url: 'https://maps.app.goo.gl/j4ZBKDtC3Ub2c8MB7' }],
  },
  {
    id: 'jogi-talab',
    name: 'Jogi Talab',
    area: 'Udaipur · Titrdi',
    category: 'lake',
    habitat: 'Lakes & wetlands',
    description: 'A lakeside spot in Titrdi, shared by members for a birding morning. Watch from the shore without disturbing the birds.',
    time: 'Daylight, after checking access',
    season: 'Check water & access conditions',
    image: jogiTalab,
    imageAlt: 'Palm trees and a low hillside reflected in the still blue water of Jogi Talab',
    imagePosition: '50% 45%',
    photoNote: 'Photo shared for this guide. Original photographer and reuse licence were not specified.',
    mapCoordinates: centers['jogi-talab'],
    mapLabel: 'Jogi Talab',
    access: 'Go in daylight and keep away from unstable banks. Ask fellow members for approach advice, and avoid crossing private land.',
    birds: [],
    birdNote: 'Take time to scan the water and shoreline from a distance. Ask the group what members have seen recently.',
    sources: [{ label: 'Jogi Talab · location shared by members', url: 'https://maps.app.goo.gl/mzVBwV5V2mmGAB3TA' }],
  },
  {
    id: 'fateh-sagar',
    name: 'Fateh Sagar',
    area: 'Udaipur · Rani Road',
    category: 'lake',
    habitat: 'Lakes & wetlands',
    description: 'A familiar lakeside walk along Rani Road. Bring your binoculars and pause to scan the water instead of walking straight past.',
    time: 'Early morning',
    season: 'Cooler months',
    image: fatehSagar,
    imageAlt: 'Blue water at Fateh Sagar Lake, with the lakeside railing and Aravalli hills beyond',
    photo: {
      label: 'Fateh Sagar Lake, Udaipur1.jpg',
      author: 'WikiAnchor10',
      url: 'https://commons.wikimedia.org/wiki/File:Fateh_Sagar_Lake,_Udaipur1.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
    mapCoordinates: centers['fateh-sagar'],
    mapLabel: 'Fateh Sagar Pal promenade',
    access: 'Stay on public lakeside paths and keep clear of traffic and wet lake edges. Ask the group where members have been watching recently.',
    birds: ['Grey heron', 'Little cormorant'],
    birdNote: 'Local observations around the lake include grey herons and little cormorants. Ask in the group for recent sightings.',
    sources: [
      { label: 'Grey heron · local observation', url: 'https://www.inaturalist.org/observations/411724835' },
      { label: 'Little cormorant · local observation', url: 'https://www.inaturalist.org/observations/411924277' },
    ],
  },
  {
    id: 'pichola',
    name: 'Lake Pichola',
    area: 'Udaipur · Gangaur Ghat',
    category: 'lake',
    habitat: 'Lakes & wetlands',
    description: 'Stop at Gangaur Ghat for a birdwatch by the water. A handy old-city spot when you have time for a shorter outing.',
    time: 'Early morning',
    season: 'Cooler months',
    image: pichola,
    imageAlt: 'Lake Pichola in Udaipur, with the Lake Palace and hills across the water',
    photo: {
      label: 'Udaipur Lake India.JPG',
      author: 'Uri Sittan / Tripo',
      url: 'https://commons.wikimedia.org/wiki/File:Udaipur_Lake_India.JPG',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
    mapCoordinates: centers.pichola,
    mapLabel: 'Gangaur Ghat public waterfront',
    access: 'Watch your footing on the ghat steps, especially when wet. Give worshippers and residents space, and stay out of private hotel grounds.',
    birds: ['Tufted duck', 'Eurasian coot', 'Bank myna'],
    birdNote: 'Local observations include tufted ducks and Eurasian coots on the lake, and bank mynas near the old-city shoreline. Sightings change with the season.',
    sources: [
      { label: 'Tufted duck · Pichola observation', url: 'https://www.inaturalist.org/observations/147609454' },
      { label: 'Eurasian coot · Pichola observation', url: 'https://www.inaturalist.org/observations/147682058' },
      { label: 'Bank myna · shoreline observation', url: 'https://www.inaturalist.org/observations/413920861' },
    ],
  },
  {
    id: 'gulab-bagh',
    name: 'Gulab Bagh',
    area: 'Udaipur · Udiapole',
    category: 'woodland',
    habitat: 'Parks & wooded areas',
    description: 'Walk the garden paths and pause beneath the old trees to listen. A change from the lakeside for your next birding morning.',
    time: 'Morning, after gates open',
    season: 'Cooler months',
    image: gulabBagh,
    imageAlt: 'A tiered fountain surrounded by mature trees in Gulab Bagh garden, Udaipur',
    imagePosition: '50% 52%',
    photo: {
      label: 'GulabBagh.jpg',
      author: 'Vishal0soni',
      url: 'https://commons.wikimedia.org/wiki/File:GulabBagh.jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
    mapCoordinates: centers['gulab-bagh'],
    mapLabel: 'Gulab Bagh Main Road approach',
    access: 'Keep to the garden paths and watch for free-flying birds. The ticketed Bird Park is separate from birdwatching in the garden; there’s no need to approach enclosures.',
    birds: ['Rose-ringed parakeet'],
    birdNote: 'Rose-ringed parakeets have been recorded locally. Listen around the trees and ask fellow members about other recent sightings in the garden.',
    sources: [
      { label: 'Wild parakeet · community observation', url: 'https://www.inaturalist.org/observations/410933377' },
    ],
  },
];

type EbirdHotspot = (typeof ebirdData.hotspots)[number];

// The eBird export contains a few names for places already represented by a
// member spot. Keep those cards and add the remaining public hotspots below.
const representedEbirdHotspots = new Set([
  'L3326360', // Jungle Safari Park
  'L4718989', // Fateh Sagar
  'L2528905', // Pichola
  'L6469497', // Jogi Talab
  'L5380258', // Gulab Bagh
  'L6450293', // Nela Talab
]);

// Places the group asked to drop from the guide.
const excludedEbirdHotspots = new Set([
  'L39027831', // Lake Taj Lake Palace
  'L40295267', // MPUAT--College of Community & Applied Sciences (CTAE)
  'L57238889', // Sajjangarh WLS- Monsoon Palace
  'L28664434', // Lakshman Sagar, Nauwa
]);

type HotspotExtra = {
  image: ImageMetadata;
  alt: string;
  checkNearby?: boolean;
};

// Member-supplied photos for eBird cards. All are shared without a stated
// photographer or reuse licence, so they carry a photo note instead of a credit.
const hotspotExtras: Record<string, HotspotExtra> = {
  L4736552: {
    image: badiTalab,
    alt: 'Badi Talab seen from a scrub-covered hill at sunset, the lake winding between the Aravalli hills',
  },
  L6596301: {
    image: udaiSagar,
    alt: 'The old stone dam wall of Udai Sagar Lake beside still green water, with a wooded hill reflected behind',
  },
  L24319955: {
    image: bagdarahNaturePark,
    alt: 'Aerial view of the lake and dry forest of Bagdarah Nature Park at sunset, with a track through the trees',
  },
  L3035300: {
    image: sajjangarhWildlifeSanctuary,
    alt: 'The Maharana Pratap Nature Trail gate at Sajjangarh Wildlife Sanctuary, with a leopard statue above the sign and a wooded hillside behind',
  },
  L6437763: {
    image: govardhanSagar,
    alt: 'Curving fountains and paved walkways in the garden beside Govardhan Sagar Lake, with the lake and city beyond',
  },
  L6652509: {
    image: chirwaVillagePond,
    alt: 'Chirwa village pond reflecting the sky, with a low rocky hill and palms on the far bank',
  },
  L23246262: {
    image: tajAravaliResort,
    alt: 'Aerial view of Taj Aravali Resort’s low stone buildings and lawns among wooded Aravalli hills at sunrise',
    checkNearby: true,
  },
  L27158434: {
    image: hotelTridentUdaipur,
    alt: 'The terrace restaurant at Hotel Trident Udaipur, with tables, a white pavilion and the lake and hills beyond',
    checkNearby: true,
  },
  L8219952: {
    image: karniMataWalkingTrail,
    alt: 'A red cable car above the green hillside on the Karni Mata ropeway, with the lake and city below',
  },
  L10708547: {
    image: mewarBiodiversityPark,
    alt: 'The Butterfly Zone gate at Mewar Biodiversity Park, with a butterfly emblem and a wooded hill behind',
  },
  L6658859: {
    image: pahadaLake,
    alt: 'Painted storks wading in the shallow water of Pahada lake, with a green bank and scattered debris behind',
  },
  L6653332: {
    image: garbageDumpNearIim,
    alt: 'A cattle egret standing beside a black cow on a rubbish-strewn bank at the garbage dump near IIM Udaipur',
  },
  L6080107: {
    image: swaroopSagar,
    alt: 'A white domed pavilion and stone ghats beside the calm water of Swaroop Sagar, with trees and buildings across the lake',
  },
  L30472859: {
    image: peaceStop,
    alt: 'A group of painted storks resting on a grassy bank beside water at Peace Stop',
  },
  L31029666: {
    image: dudhTalai,
    alt: 'View from Dudh Talai over the lake, with white domed temples in the water, ghats and the city beyond',
  },
  L8266765: {
    image: mohanlalSukhadiaUniversity,
    alt: 'Aerial view of the main building and gardens at Mohanlal Sukhadia University, with the tricolour on the flagpole',
  },
  L6079961: {
    image: sahelionKiBari,
    alt: 'A tiered fountain playing in the pool at Sahelion Ki Bari, with flowering trees and paved walkways around it',
  },
  L31707428: {
    image: kewraReserveForest,
    alt: 'Split kewra leaves drying on mats in a clearing at Kewra Reserve Forest, with tall trees and a thatched shelter behind',
  },
  L10708263: {
    image: purohitKiTalab,
    alt: 'Boats moored on the blue water of Purohit Ki Talab, with wooded hills around the shore',
  },
  L25941647: {
    image: krishiVigyanKendra,
    alt: 'The stone entrance building of Krishi Vigyan Kendra at Bargaon, with a Hindi sign and climbing plants',
  },
  L10919952: {
    image: prakritiSaadhnaKendra,
    alt: 'Sunset behind a dark, rounded hill seen from Prakriti Saadhna Kendra, with bare trees in the foreground',
  },
  L6342206: {
    image: shilpgram,
    alt: 'A round thatched hut and terracotta relief panels at Shilpgram, with trees and bare earth around',
  },
  L38525358: {
    image: fatehGarh,
    alt: 'Aerial view of the hilltop Fateh Garh heritage resort above wooded slopes and a winding road',
  },
  L8266760: {
    image: sukhadiaScienceCollegeZoology,
    alt: 'The gated entrance to the Departments of Physics and Zoology at Sukhadia Science College, with signs on either side',
  },
  L6342094: {
    image: dilipNiwasHomestay,
    alt: 'Dilip Niwas Homestay, a multi-storey building with lit balconies and a pool, surrounded by dense green trees at dusk',
    checkNearby: true,
  },
  L28022542: {
    image: royalCemetery,
    alt: 'A bronze-winged jacana walking through shallow water and marsh plants at the Royal Cemetery wetland',
  },
};

function ebirdSpot(hotspot: EbirdHotspot): Spot {
  const isLake = /lake|talab|pond|sagar|swaroop|wetland/i.test(hotspot.name);
  const coordinates = `${hotspot.lat},${hotspot.lng}` as `${number},${number}`;
  const extra = hotspotExtras[hotspot.locId];
  const baseDescription = `An eBird hotspot with ${hotspot.species.length} bird species recorded across ${hotspot.numChecklistsAllTime} checklists. Check local access before visiting and watch from public areas.`;
  return {
    id: `ebird-${hotspot.locId.toLowerCase()}`,
    name: hotspot.name,
    area: 'Udaipur · eBird hotspot',
    category: isLake ? 'lake' : 'woodland',
    habitat: isLake ? 'Lakes & wetlands' : 'Parks & wooded areas',
    description: extra?.checkNearby
      ? `${baseDescription} The marker sits on a private hotel or homestay, so check the surrounding public lanes, fields and shoreline instead of entering the grounds.`
      : baseDescription,
    time: 'Daylight, after checking access',
    season: 'Sightings vary by season',
    ...(extra ? {
      image: extra.image,
      imageAlt: extra.alt,
      photoNote: 'Photo shared for this guide. Original photographer and reuse licence were not specified.',
    } : {}),
    ...(extra?.checkNearby ? { tag: 'Check nearby' } : {}),
    ...(hotspot.locId === 'L2528899' ? {
      image: cityPalaceUdaipur,
      imageAlt: 'City Palace above Lake Pichola in Udaipur',
      photo: {
        label: 'City Palace over Lake Pichola, Udaipur',
        author: 'Jakub Hałun',
        url: 'https://commons.wikimedia.org/wiki/File:20191207_City_Palace,_Udaipur,_1422_7187.jpg',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      },
      birdPhoto: {
        image: indianPondHeron,
        alt: 'Indian pond-heron standing on the stone edge of water near City Palace, Udaipur',
        label: 'Indian pond-heron near City Palace, Udaipur',
        author: 'B Jaeger-Stanley',
        url: 'https://www.inaturalist.org/observations/189448637',
        license: 'CC BY 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      },
    } : {}),
    mapCoordinates: coordinates,
    mapLabel: hotspot.name,
    access: extra?.checkNearby
      ? 'This is a private property. Do not enter guest areas; watch from public roads, lanes and viewpoints nearby, and keep well away from birds, nests and private land.'
      : 'Use public access only, follow local rules, and keep well away from birds, nests and private property.',
    birds: hotspot.species.map((species) => species.comName),
    birdNote: 'Species names come from the eBird all-time hotspot list. Recent sightings can change; check eBird before heading out.',
    sources: [
      { label: `eBird hotspot · ${hotspot.numSpeciesAllTime} species`, url: `https://ebird.org/hotspot/${hotspot.locId}` },
      { label: 'Photos on Google Images', url: `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(`${hotspot.name} Udaipur`)}` },
      { label: 'Photos on Google Maps', url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${hotspot.name} Udaipur`)}` },
    ],
  };
}

export const spots: Spot[] = [
  ...memberSpots,
  ...ebirdData.hotspots
    .filter((hotspot) => !representedEbirdHotspots.has(hotspot.locId) && !excludedEbirdHotspots.has(hotspot.locId))
    .map(ebirdSpot),
];

export function googleMapsUrl(coordinates: NonNullable<Spot['mapCoordinates']>): string {
  const url = new URL('https://www.google.com/maps/search/');
  url.searchParams.set('api', '1');
  url.searchParams.set('query', coordinates);
  return url.href;
}
