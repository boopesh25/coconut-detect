// Placeholder client. Replace with IBM watsonx.ai / Watson SDK calls.
// Read credentials from window.__IBM_CONFIG__ injected at runtime (see ibm-config.sample.js).

export async function generateChatResponse({ message, persona }) {
  // Simulate persona-aware tone. Replace with API call.
  const prefix = persona === 'professional'
    ? 'Professional tone'
    : 'Student-friendly tone';
  return `${prefix}: Based on your question "${message}", here is guidance on savings, taxes, and investments. (Connect IBM GenAI here)`;
}

export async function generateBudgetSummary(inputs) {
  const income = Number(inputs.income || 0);
  const expenses = ['housing','utilities','groceries','transport','other']
    .map(k => Number(inputs[k] || 0))
    .reduce((a,b)=>a+b,0);
  const savings = Math.max(0, income - expenses);
  const savingsRate = income > 0 ? (savings / income) * 100 : 0;
  const lines = [
    `Income: $${income.toFixed(2)}`,
    `Expenses: $${expenses.toFixed(2)}`,
    `Estimated Savings: $${savings.toFixed(2)} (${savingsRate.toFixed(1)}%)`,
    '',
    'Tip: Aim for 3–6 months of expenses in emergency savings.',
    '(Replace with IBM GenAI-generated narrative)'
  ];
  return lines.join('\n');
}

export async function analyzeSpendingFromCsv(csvText) {
  // Minimal CSV parser (no quotes/escapes). Expected columns: date,description,category,amount
  const rows = csvText.trim().split(/\r?\n/).map(r => r.split(','));
  const header = rows.shift() || [];
  const idx = {
    date: header.indexOf('date'),
    description: header.indexOf('description'),
    category: header.indexOf('category'),
    amount: header.indexOf('amount')
  };
  const byCategory = new Map();
  let total = 0;
  for (const r of rows) {
    const cat = (r[idx.category] || 'Uncategorized').trim();
    const amt = Math.abs(Number(r[idx.amount] || 0));
    total += amt;
    byCategory.set(cat, (byCategory.get(cat) || 0) + amt);
  }
  const sorted = Array.from(byCategory.entries()).sort((a,b)=>b[1]-a[1]);
  const top = sorted.slice(0, 3);
  const insights = [
    `Total spend: $${total.toFixed(2)}`,
    'Top categories:'
  ];
  for (const [cat, amt] of top) insights.push(`- ${cat}: $${amt.toFixed(2)}`);
  insights.push('', 'Suggestion: Set category-level budgets 10–15% below current spend.');
  insights.push('(Replace with IBM Watson NLP-enhanced insights)');
  return insights.join('\n');
}

