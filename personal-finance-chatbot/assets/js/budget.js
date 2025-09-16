import { generateBudgetSummary } from './services/ibmClient.js';

const form = document.getElementById('budget-form');
const output = document.getElementById('budget-output');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  output.textContent = 'Generating summary…';
  try {
    const summary = await generateBudgetSummary(data);
    output.textContent = summary;
  } catch (err) {
    output.textContent = 'Sorry, something went wrong.';
    // eslint-disable-next-line no-console
    console.error(err);
  }
});

