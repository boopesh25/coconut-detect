import { analyzeSpendingFromCsv } from './services/ibmClient.js';

const fileInput = document.getElementById('csvFile');
const analyzeBtn = document.getElementById('analyzeBtn');
const output = document.getElementById('insights-output');

analyzeBtn.addEventListener('click', async () => {
  const file = fileInput.files && fileInput.files[0];
  if (!file) {
    output.textContent = 'Please select a CSV file.';
    return;
  }
  output.textContent = 'Analyzing…';
  try {
    const text = await file.text();
    const insights = await analyzeSpendingFromCsv(text);
    output.textContent = insights;
  } catch (err) {
    output.textContent = 'Sorry, something went wrong.';
    // eslint-disable-next-line no-console
    console.error(err);
  }
});

