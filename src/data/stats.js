import { allCountries } from './countries.js';
import { visaTypes } from './visas.js';

// REPLACE the two numbers marked "replace" with your real figures before you go live.
// Do not publish numbers that are not true.
export const stats = [
  { value: 500, suffix: '+', label: 'Applicants guided', tone: 'orange' },     // replace
  { value: allCountries.length, suffix: '', label: 'Countries we cover', tone: 'blue' },
  { value: 5, suffix: '+', label: 'Years of experience', tone: 'green' },      // replace
  { value: visaTypes.length, suffix: '', label: 'Visa categories handled', tone: 'yellow' },
];
