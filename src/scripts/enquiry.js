// Turns the form into a pre-filled WhatsApp message. No server, nothing stored.
document.querySelectorAll('form[data-enquiry]').forEach((form) => {
  const status = form.querySelector('[data-status]');
  const preset = new URLSearchParams(location.search);
  for (const key of ['visa', 'country']) {
    if (preset.get(key)) form.elements[key].value = preset.get(key);
  }
  // A country without its own chip (for example Spain) is sent as "Other" plus a note.
  const wanted = preset.get('country');
  if (wanted && !form.querySelector('input[name="country"]:checked')) {
    const other = [...form.querySelectorAll('input[name="country"]')].find((r) => /^other/i.test(r.value));
    if (other) other.checked = true;
    if (form.elements.message && !form.elements.message.value) form.elements.message.value = `I am interested in ${wanted}.`;
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const rows = [['name', 'Name'], ['phone', 'Phone'], ['email', 'Email'], ['address', 'Address'],
      ['visa', 'Visa type'], ['country', 'Country'], ['qualification', 'Qualification'],
      ['timeline', 'Travel plan'], ['passport', 'Passport'], ['message', 'Message']];
    const text = [`*New enquiry from the website*`, '',
      ...rows.map(([k, label]) => [label, String(data.get(k) || '').trim()])
        .filter(([, v]) => v).map(([label, v]) => `*${label}:* ${v}`)].join('\n');
    const url = `https://wa.me/${form.dataset.number}?text=${encodeURIComponent(text)}`;
    status.innerHTML = 'WhatsApp is opening. Press <strong>Send</strong> there to reach us. ';
    const a = Object.assign(document.createElement('a'), { href: url, target: '_blank', rel: 'noopener', textContent: 'Open WhatsApp again' });
    status.append(a);
    if (!window.open(url, '_blank')) location.href = url;
  });
});
