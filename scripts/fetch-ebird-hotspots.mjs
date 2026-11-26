import { writeFile, rename } from 'node:fs/promises';

// Fetches eBird hotspots near Udaipur and each hotspot's all-time species list.
// Requires EBIRD_API_KEY (personal key from https://ebird.org/api/keygen).
const root = new URL('../', import.meta.url);
const apiKey = process.env.EBIRD_API_KEY;
if (!apiKey) throw new Error('Set EBIRD_API_KEY (https://ebird.org/api/keygen)');

const CENTER = { lat: 24.5854, lng: 73.7125, distKm: 15 };
const snapshotPath = new URL('src/data/ebird-hotspots.json', root);

async function get(path) {
  const response = await fetch(`https://api.ebird.org/v2${path}`, {
    signal: AbortSignal.timeout(15000),
    headers: { 'x-ebirdapitoken': apiKey, 'User-Agent': 'CityOfBirds/1.0 (https://github.com/Logan1x/city-of-birds)' },
  });
  if (!response.ok) throw new Error(`eBird returned HTTP ${response.status} for ${path}`);
  return response.json();
}

const taxonomy = await get('/ref/taxonomy/ebird?fmt=json&locale=en');
const namesByCode = new Map(taxonomy.map(entry => [entry.speciesCode, entry]));
console.log(`[ebird] taxonomy: ${namesByCode.size} taxa`);

const hotspots = await get(`/ref/hotspot/geo?lat=${CENTER.lat}&lng=${CENTER.lng}&dist=${CENTER.distKm}&fmt=json`);
console.log(`[ebird] hotspots within ${CENTER.distKm} km: ${hotspots.length}`);

const snapshot = {
  fetchedAt: new Date().toISOString(),
  center: CENTER,
  hotspots: [],
};
for (const hotspot of hotspots) {
  try {
    const codes = await get(`/product/spplist/${hotspot.locId}`);
    const species = codes
      .map(code => namesByCode.get(code))
      .filter(Boolean)
      .filter(entry => entry.category === 'species' || entry.category === 'issf')
      .sort((a, b) => a.comName.localeCompare(b.comName))
      .map(entry => ({ code: entry.speciesCode, comName: entry.comName, sciName: entry.sciName, family: entry.familyComName }));
    const unmapped = codes.length - species.length;
    snapshot.hotspots.push({
      locId: hotspot.locId,
      name: hotspot.locName,
      lat: hotspot.lat,
      lng: hotspot.lng,
      latestObsDt: hotspot.latestObsDt ?? null,
      numSpeciesAllTime: hotspot.numSpeciesAllTime,
      numChecklistsAllTime: hotspot.numChecklistsAllTime,
      species,
    });
    console.log(`[ebird] ${hotspot.locName}: ${species.length} species${unmapped > 0 ? ` (${unmapped} non-species codes skipped)` : ''}`);
  } catch (error) {
    console.warn(`[ebird] ${hotspot.locName} failed: ${error.message}`);
  }
  // Stay under eBird's 100 requests/hour ceiling for a personal key.
  await new Promise(resolve => setTimeout(resolve, 400));
}
snapshot.hotspots.sort((a, b) => b.numSpeciesAllTime - a.numSpeciesAllTime);
await writeFile(new URL('src/data/ebird-hotspots.json.tmp', root), JSON.stringify(snapshot, null, 2) + '\n');
await rename(new URL('src/data/ebird-hotspots.json.tmp', root), snapshotPath);
const totalSpecies = new Set(snapshot.hotspots.flatMap(h => h.species.map(s => s.code))).size;
console.log(`[ebird] wrote ${snapshot.hotspots.length} hotspots, ${totalSpecies} unique species across all`);
