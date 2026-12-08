// This owner-only preview has no submission client, captcha, or external form action.
const form = document.getElementById('review-form');
form.addEventListener('submit', event => event.preventDefault());
form.querySelector('fieldset').disabled = false;
const service = form.elements.service_interest;
const labels = {review: 'Growth Systems Review', sprint: 'Build & Fix Sprint', support: 'Ongoing Growth Support'};
const selected = new URLSearchParams(location.search).get('interest');
if (Object.hasOwn(labels, selected)) service.value = labels[selected];
const context = document.getElementById('interest-context');
function showInterest() {
  context.hidden = service.value === 'Not sure yet';
  context.textContent = context.hidden ? '' : 'Interested in: ' + service.value;
}
service.addEventListener('change', showInterest);
showInterest();
const message = form.elements.message;
message.addEventListener('input', () => {
  document.getElementById('message-count').textContent = message.value.length + ' / 2000';
});
form.elements.website.addEventListener('blur', event => {
  const value = event.target.value.trim();
  event.target.value = value && !/^[a-z][a-z\d+.-]*:\/\//i.test(value) ? 'https://' + value : value;
});
