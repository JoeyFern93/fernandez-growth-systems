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

  const launch = document.querySelector('[data-launch]');
  if (launch) {
    const checks = [...launch.querySelectorAll('input')];
    const status = launch.querySelector('output');
    const tally = () => {
      const n = checks.filter(item => item.checked).length;
      status.textContent = n + ' of ' + checks.length + ' verified. ' +
        (n === checks.length ? 'Keep the backup and your test results with the handoff notes.' :
          'Check the remaining items with your developer.');
    };
    launch.addEventListener('change', tally);
    tally();
    status.hidden = false;
  }

  const local = document.querySelector('[data-local]');
  if (local) {
    const status = local.querySelector('output');
    const compare = () => {
      const [first, second] = [...local.querySelectorAll('select')].map(item => item.value);
      let note = 'Choose a result for both locations to see what to check next.';
      if (first && second) {
        if (first === 'none' || second === 'none') {
          note = 'A missing map tells us little about your position. Try a more specific service search and check the regular website links separately.';
        } else if (first !== second) {
          const place = first === 'in' ? 'Oceanside' : 'Carlsbad';
          note = 'You appeared in ' + place + ' only. Compare the businesses shown in each city and repeat the check from the same places. Distance can change the results.';
        } else if (first === 'in') {
          note = 'You appeared in both places. Open the listing on a phone and check the link, phone number and request form for the service you searched.';
        } else {
          note = 'Start with the business category and service details. Check that the website has a page answering this search, then compare the result with a search for your business name.';
        }
      }
      status.textContent = note;
    };
    local.addEventListener('change', compare);
    compare();
    status.hidden = false;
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
