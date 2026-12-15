// Business and contact configuration for Himanshi International.
export const site = {
  name: 'Himanshi International',
  contactName: 'Hemraj Dangi',
  url: 'https://www.himanshiinternational.com',
  whatsapp: '919039297847',
  phone: '+91 90392 97847',
  email: 'himanshi.international96@gmail.com',
  address: {
    street: 'Ward No. 05, Bus Stand, 467/2, in front of Balaji Mandir',
    city: 'Soyat Kalan',
    region: 'Madhya Pradesh',
    postal: '465449',
    country: 'IN',
  },
  mapUrl: 'https://maps.app.goo.gl/bX6SzyqXYs19ELtR8',
  mapQuery: '24.1888765,76.1727969',
  geo: { lat: 24.1888765, lng: 76.1727969 },
  instagram: '',
  facebook: '',
  hours: 'Monday to Saturday, 10 am to 6 pm',
};

export const waLink = (text = `Hello ${site.name}, I would like to ask about a visa.`) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const telLink = `tel:${site.phone.replace(/[^\d+]/g, '')}`;
