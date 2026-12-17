(() => {
  'use strict';

  // One synthetic request per scenario. No personal details, storage or network.
  for (const demo of document.querySelectorAll('[data-inquiry-demo]')) {
    const one = selector => demo.querySelector(selector);
    const options = [...demo.querySelectorAll('[data-test]')];
    const retry = one('[data-retry]');
    const tasks = new Set();
    const queue = new Set();
    let posted = 0;

    function deliver(id, online) {
      if (online) {
        tasks.add(id);
        queue.delete(id);
      } else {
        queue.add(id);
      }
    }

    function show(message) {
      one('[data-posted]').textContent = posted;
      one('[data-saved]').textContent = tasks.size;
      one('[data-pending]').textContent = queue.size;
      one('[data-note]').textContent = message;
      retry.hidden = queue.size === 0;
    }

    for (const choice of options) {
      choice.addEventListener('click', () => {
        options.forEach(button => button.setAttribute('aria-pressed', String(choice === button)));
        tasks.clear();
        queue.clear();
        const scenario = choice.dataset.test;
        posted = scenario === 'repeat' ? 2 : 1;
        for (let n = 0; n < posted; n++) deliver('patio-01', scenario !== 'down');
        show({
          new: 'Sales gets one callback task with the request, contact details and original source.',
          repeat: 'Both submissions have the same request ID. Sales gets a single task, so the customer gets one callback.',
          down: 'The request is waiting. The team gets an alert and can still return the call. Reconnect to send the saved request.'
        }[scenario]);
      });
    }
    retry.addEventListener('click', () => {
      queue.forEach(id => deliver(id, true));
      show('The saved request reached sales. One task is ready and the queue is empty.');
      one('[data-test="down"]').focus({preventScroll:true});
    });
    one('.fs-switch').hidden = false;
  }

  const calc = document.querySelector('[data-math]');
  if (calc) {
    const [profit, rate] = calc.querySelectorAll('input');
    const usd = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD'});
    const calculate = () => {
      const value = profit.valueAsNumber * rate.valueAsNumber / 100;
      calc.querySelector('output').textContent = profit.validity.valid && rate.validity.valid
        ? usd.format(value) + ' per qualified inquiry'
        : 'Enter a profit from $0 to $100 million and a close rate between 0 and 100%.';
    };
    calc.addEventListener('input', calculate);
    calculate();
  }
})();
