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
