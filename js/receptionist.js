(() => {
  const service = document.querySelector('#contact-service');
  const requested = new URLSearchParams(location.search).get('plan');
  if (service && ['Essential', 'Professional', 'Business'].includes(requested)) {
    service.value = requested;
  }
  const section = document.querySelector('#estimate');
  if (!section) return;
  const plan = section.querySelector('#plan');
  const minutes = section.querySelector('#minutes');
  const bill = section.querySelector('#bill');
  const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
  function updateEstimate() {
    if (!minutes.value || !minutes.validity.valid) {
      bill.value = 'Enter a whole number of minutes, zero or more.';
      return;
    }
    const { mins, rate, fee } = plan.selectedOptions[0].dataset;
    const extra = Math.max(0, minutes.valueAsNumber - Number(mins));
    const monthly = Number(rate) + extra * 0.35;
    bill.value = usd.format(monthly) + ' per month · ' + extra + ' extra minutes\n' +
      usd.format(monthly + Number(fee)) + ' for month one with setup';
  }
  section.hidden = false;
  section.addEventListener('input', updateEstimate);
  updateEstimate();
})();

(() => {
  const scenario = document.querySelector('#reception-scenario');
  if (!scenario) return;
  const samples = {
    hvac: {
      caller: 'My AC is running, but it’s blowing warm air.',
      reply: 'I can take down the details. What part of town are you in?',
      tag: 'Service inquiry',
      title: 'AC repair request',
      name: 'Elena · Homeowner',
      need: 'AC repair in Leon Valley',
      next: 'Return call in Spanish after 3 pm'
    },
    agency: {
      caller: 'I’m looking for a new insurance policy for my business.',
      reply: 'Of course. What kind of business do you operate?',
      tag: 'Consultation inquiry',
      title: 'Commercial coverage inquiry',
      name: 'Jordan · Business owner',
      need: 'Discuss coverage for a retail store',
      next: 'Return call tomorrow morning'
    },
    studio: {
      caller: 'We spend hours scheduling appointments by phone. Can you automate that?',
      reply: 'Renatus helps businesses automate scheduling. What do you use to manage appointments today?',
      tag: 'Qualified inquiry',
      title: 'Appointment automation',
      name: 'Alex · Service business',
      need: 'Calls, scheduling and email reminders',
      next: 'Prepare an automation consultation'
    }
  };
  scenario.closest('.reception-scenario-control').hidden = false;
  scenario.addEventListener('change', () => {
    const sample = samples[scenario.value];
    if (!sample) return;
    for (const [key, value] of Object.entries(sample)) {
      document.getElementById('sample-' + key).textContent = value;
    }
  });
})();
