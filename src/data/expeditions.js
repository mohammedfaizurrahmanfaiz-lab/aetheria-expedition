export const EXPEDITION_CATEGORIES = [
  'All Expeditions',
  'High Altitude',
  'Sub-Arctic',
  'Volcanic',
  'Deep Jungle',
];

export const SIGNATURE_EXPEDITIONS = [
  {
    id: 'patagonia-icefields',
    code: '01',
    title: 'Patagonia Icefields',
    region: 'Southern Patagonia',
    category: 'High Altitude',
    difficulty: 'GRADE IV // EXTREME',
    duration: '14 DAYS',
    elevationGain: '+3,420M',
    shortLat: 'LAT 49.2712° S',
    fullCoordinates: '49.2712° S, 73.1128° W',
    season: 'NOV — FEB',
    hook: 'Where jagged granite meets eternal Patagonian ice.',
    overview:
      'A private ski-and-crampon crossing across the Hielo Continental Sur beneath the sheer vertical spires of Fitz Roy and Cerro Torre, anchored by heated geodesic storm domes.',
    image:
      'https://images.unsplash.com/photo-1791462183426-0357d1233741?auto=format&fit=crop&w=1800&q=85',
    itinerary: [
      {
        days: 'DAY 01–03',
        title: 'El Chaltén Approach & Marconi Staging',
        altitude: '1,540M',
        detail:
          'Helicopter gear drop at Paso Marconi; crevasse rescue calibration and pulk rigging.',
      },
      {
        days: 'DAY 04–08',
        title: 'Hielo Continental Glacial Traverse',
        altitude: '2,180M',
        detail:
          'Five-day whiteout navigation across wind-scoured blue ice beside Cerro Torre’s western face.',
      },
      {
        days: 'DAY 09–12',
        title: 'Gorilla Ridge & Cirque de los Altares',
        altitude: '2,890M',
        detail:
          'Technical mixed ascent to the granite amphitheater overlooking the Pacific fjordlands.',
      },
      {
        days: 'DAY 13–14',
        title: 'Viedma Descent & Estancia Extraction',
        altitude: '420M',
        detail:
          'Glacial moraine descent to Lago Viedma with private boat transfer and fireside debrief.',
      },
    ],
    readiness: [
      { label: 'Technical Ice & Crampon', value: 88 },
      { label: 'Katabatic Wind Exposure', value: 94 },
      { label: 'Self-Sufficient Load', value: 82 },
      { label: 'Cold-Weather Layering', value: 85 },
    ],
  },
  {
    id: 'kamchatka-volcanic',
    code: '02',
    title: 'Kamchatka Volcanic Traverse',
    region: 'Kamchatka Rim',
    category: 'Volcanic',
    difficulty: 'GRADE V // TECHNICAL',
    duration: '11 DAYS',
    elevationGain: '+4,180M',
    shortLat: 'LAT 56.0567° N',
    fullCoordinates: '56.0567° N, 160.6422° E',
    season: 'JUL — SEP',
    hook: 'Smoking basalt calderas beside sub-arctic Pacific glaciers.',
    overview:
      'Charted across the Klyuchevskaya volcanic belt by private Mi-8 heli-insert and ridge bivouacs—combining ash-scree scrambles, sulfur fumarole vents, and hanging crater rims.',
    image:
      'https://images.unsplash.com/photo-1686477314993-948430a296c1?auto=format&fit=crop&w=1800&q=85',
    itinerary: [
      {
        days: 'DAY 01–02',
        title: 'Petropavlovsk Briefing & Heli Insertion',
        altitude: '1,100M',
        detail:
          'Low-altitude flight over the Avacha chain into Tolbachik’s obsidian lava plateau.',
      },
      {
        days: 'DAY 03–06',
        title: 'Tolbachik Fissure & Basalt Canyons',
        altitude: '2,650M',
        detail:
          'Trek across cooled pahoehoe flows and geothermal vents with thermal-cam night scouting.',
      },
      {
        days: 'DAY 07–09',
        title: 'Kamen & Bezymianny Ridge Ascent',
        altitude: '3,840M',
        detail:
          'Roped alpine climb over volcanic snowfields facing the active Klyuchevskoy cone.',
      },
      {
        days: 'DAY 10–11',
        title: 'Thermal Springs & Pacific Extraction',
        altitude: '210M',
        detail:
          'Descent to wild mineral springs before coastal flight back to base.',
      },
    ],
    readiness: [
      { label: 'Volcanic Scree & Mixed', value: 91 },
      { label: 'Thermal & Particulate Kit', value: 86 },
      { label: 'Heli-Remote Autonomy', value: 95 },
      { label: 'Vertical Endurance', value: 89 },
    ],
  },
  {
    id: 'svalbard-polar',
    code: '03',
    title: 'Svalbard Polar Crossing',
    region: 'Svalbard Arctic',
    category: 'Sub-Arctic',
    difficulty: 'GRADE IV // POLAR',
    duration: '16 DAYS',
    elevationGain: '+1,890M',
    shortLat: 'LAT 78.2232° N',
    fullCoordinates: '78.2232° N, 15.6267° E',
    season: 'MAR — MAY',
    hook: 'Endless twilight across sculpted High-Arctic sea ice.',
    overview:
      'An ultra-high-latitude expedition through Spitsbergen’s untouched Atomfjella range—man-hauling carbon expedition sleds between glacier passes and ice-locked sea canyons.',
    image:
      'https://images.unsplash.com/photo-1488429048010-42f9def71c2d?auto=format&fit=crop&w=1800&q=85',
    itinerary: [
      {
        days: 'DAY 01–03',
        title: 'Longyearbyen Staging & Polar Protocols',
        altitude: '340M',
        detail:
          'Arctic stove mechanics, perimeter watch training, and fjord-ice thickness reconnaissance.',
      },
      {
        days: 'DAY 04–09',
        title: 'Lomonosovfonna Ice Cap Traverse',
        altitude: '1,250M',
        detail:
          'Long-horizon ski touring across blinding white plateaus under low cobalt sun.',
      },
      {
        days: 'DAY 10–13',
        title: 'Newtontoppen Summit Push',
        altitude: '1,713M',
        detail:
          'Ascent of Svalbard’s highest peak with panoramic sightlines over Hinlopen Strait.',
      },
      {
        days: 'DAY 14–16',
        title: 'Austfjorden Ice-Breaker Rendezvous',
        altitude: '0M',
        detail:
          'Sea-ice exit to a waiting polar expedition vessel with sauna and darkroom suite.',
      },
    ],
    readiness: [
      { label: 'Sub-Zero (-35°C) Protocol', value: 97 },
      { label: 'Ski & Sled Traction', value: 84 },
      { label: 'Polar Navigation', value: 92 },
      { label: 'Aerobic Stamina', value: 87 },
    ],
  },
  {
    id: 'karakoram-ascent',
    code: '04',
    title: 'Karakoram Basecamp Ascent',
    region: 'Karakoram Range',
    category: 'High Altitude',
    difficulty: 'GRADE VI // ALPINE',
    duration: '21 DAYS',
    elevationGain: '+5,240M',
    shortLat: 'LAT 35.8825° N',
    fullCoordinates: '35.8825° N, 76.5133° E',
    season: 'JUN — AUG',
    hook: 'Tracing Baltoro ice beneath Earth’s steepest giants.',
    overview:
      'An uncompromising high-altitude pilgrimage up the Baltoro highway to Concordia and Gondogoro La—paired with private hypoxia acclimatization and satellite telemetry support.',
    image:
      'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1800&q=85',
    itinerary: [
      {
        days: 'DAY 01–05',
        title: 'Skardu to Paiju Granite Gateways',
        altitude: '3,420M',
        detail:
          'Acclimatization ridge walks overlooking Trango Towers and the Braldu gorge.',
      },
      {
        days: 'DAY 06–11',
        title: 'Baltoro Ice River & Urdukas Bivouac',
        altitude: '4,130M',
        detail:
          'Moraine navigation along massive ice penitentes beneath Masherbrum’s north wall.',
      },
      {
        days: 'DAY 12–16',
        title: 'Concordia Amphitheater & K2 Base',
        altitude: '5,150M',
        detail:
          'Four-day high camp surrounded by four 8,000-meter massifs and Broad Peak’s flanks.',
      },
      {
        days: 'DAY 17–21',
        title: 'Gondogoro La Crossing & Hushe Exit',
        altitude: '5,585M',
        detail:
          'Pre-dawn fixed-line ascent of the 5,585M pass before descending into Hushe Valley.',
      },
    ],
    readiness: [
      { label: 'Hypoxic Acclimatization', value: 98 },
      { label: 'Fixed-Line & Icecraft', value: 90 },
      { label: 'Multi-Week Resilience', value: 95 },
      { label: 'High-Altitude Kit', value: 93 },
    ],
  },
  {
    id: 'socotra-trails',
    code: '05',
    title: 'Socotra Dragon Blood Trails',
    region: 'Indian Ocean Archipelago',
    category: 'Deep Jungle',
    difficulty: 'GRADE III // EXPLORATORY',
    duration: '09 DAYS',
    elevationGain: '+2,150M',
    shortLat: 'LAT 12.4634° N',
    fullCoordinates: '12.4634° N, 53.8237° E',
    season: 'OCT — APR',
    hook: 'Ancient mist canopies above prehistoric limestone canyons.',
    overview:
      'A botanical and geological odyssey across Socotra’s Diksam Plateau and Haggier granite spires—trekking through ancient Dragon’s Blood cloud forests to secluded coastal caves.',
    image:
      'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1800&q=85',
    itinerary: [
      {
        days: 'DAY 01–02',
        title: 'Hadibo & Homhil Sanctuary Ascent',
        altitude: '680M',
        detail:
          'Trailhead climb through frankincense groves to cliff-edge infinity travertine pools.',
      },
      {
        days: 'DAY 03–05',
        title: 'Haggier Massif Cloud Forest',
        altitude: '1,503M',
        detail:
          'Off-trail canyon scramble through dense endemic flora and nocturnal mist ridges.',
      },
      {
        days: 'DAY 06–07',
        title: 'Diksam Plateau & Firmhin Canopy',
        altitude: '1,020M',
        detail:
          'Bivouac beneath thousand-year-old Dracaena cinnabari canopies overlooking Dirhur Gorge.',
      },
      {
        days: 'DAY 08–09',
        title: 'Qalansiyah Lagoon & Hoq Cavern',
        altitude: '45M',
        detail:
          'Subterranean limestone trek and private dhow passage along Detwah’s white dunes.',
      },
    ],
    readiness: [
      { label: 'Limestone & Canopy Nav', value: 78 },
      { label: 'Humid Microclimate Kit', value: 82 },
      { label: 'Off-Grid Self-Reliance', value: 86 },
      { label: 'Daily Trail Volume', value: 76 },
    ],
  },
];
