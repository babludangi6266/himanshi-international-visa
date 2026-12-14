// Tabs in "Make your choice for the preferred nation". Edit freely: [name, flag file in public/flags].
// Countries that have their own page are linked there; the rest go to the enquiry form.
import { destinations } from './destinations.js';

const raw = {
  Europe: [['Belgium', 'be'], ['Denmark', 'dk'], ['France', 'fr'], ['Germany', 'de'], ['Greece', 'gr'], ['Hungary', 'hu'], ['Iceland', 'is'], ['Ireland', 'ie'], ['Italy', 'it'], ['Luxembourg', 'lu'], ['Netherlands', 'nl'], ['Poland', 'pl'], ['Portugal', 'pt'], ['Spain', 'es'], ['Sweden', 'se'], ['Switzerland', 'ch'], ['United Kingdom', 'gb']],
  'North America': [['Canada', 'ca'], ['United States', 'us'], ['Mexico', 'mx']],
  Asia: [['Japan', 'jp'], ['Singapore', 'sg'], ['United Arab Emirates', 'ae'], ['Malaysia', 'my'], ['South Korea', 'kr'], ['Thailand', 'th'], ['Hong Kong', 'hk']],
  'Latin America': [['Argentina', 'ar'], ['Brazil', 'br'], ['Chile', 'cl'], ['Colombia', 'co'], ['Costa Rica', 'cr']],
  Oceania: [['Australia', 'au'], ['New Zealand', 'nz'], ['Fiji', 'fj']],
  Africa: [['Egypt', 'eg'], ['Kenya', 'ke'], ['Mauritius', 'mu'], ['Morocco', 'ma'], ['South Africa', 'za']],
};
const slugs = Object.fromEntries(destinations.map((d) => [d.name, d.slug]));

export const regions = Object.fromEntries(Object.entries(raw).map(([region, list]) => [
  region,
  list.map(([name, flag]) => ({ name, flag, href: slugs[name] ? `/destinations/${slugs[name]}/` : `/contact/?country=${encodeURIComponent(name)}#enquiry` })),
]));
export const allCountries = Object.values(regions).flat();
