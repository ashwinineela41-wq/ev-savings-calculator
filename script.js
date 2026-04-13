// ============================
// EV Savings Calculator Logic
// ============================

function calculate() {
  // Get input values
  const distance       = parseFloat(document.getElementById('distance').value);
  const petrolMileage  = parseFloat(document.getElementById('petrolMileage').value);
  const petrolPrice    = parseFloat(document.getElementById('petrolPrice').value);
  const evEfficiency   = parseFloat(document.getElementById('evEfficiency').value);
  const electricityCost = parseFloat(document.getElementById('electricityCost').value);
  const evMaintenance  = parseFloat(document.getElementById('evMaintenance').value) || 0;

  // Validate inputs
  if (!distance || !petrolMileage || !petrolPrice || !evEfficiency || !electricityCost) {
    alert('⚠️ Please fill in all required fields!');
    return;
  }

  // ---- PETROL CALCULATIONS ----
  const litresPerDay       = distance / petrolMileage;
  const petrolCostPerDay   = litresPerDay * petrolPrice;
  const petrolCostPerMonth = petrolCostPerDay * 30;
  const petrolMaintMonthly = 2000; // avg petrol maintenance estimate
  const totalPetrolMonthly = petrolCostPerMonth + petrolMaintMonthly;

  // ---- EV CALCULATIONS ----
  const kWhPerDay       = distance / evEfficiency;
  const evCostPerDay    = kWhPerDay * electricityCost;
  const evCostPerMonth  = evCostPerDay * 30;
  const totalEvMonthly  = evCostPerMonth + evMaintenance;

  // ---- SAVINGS ----
  const monthlySavings  = totalPetrolMonthly - totalEvMonthly;
  const yearlySavings   = monthlySavings * 12;
  const fiveYearSavings = yearlySavings * 5;

  // ---- CO2 SAVINGS ----
  // Average petrol car emits ~2.3 kg CO2 per litre
  const co2PerYear = litresPerDay * 365 * 2.3;

  // ---- DISPLAY RESULTS ----
  document.getElementById('monthlySavings').textContent = formatCurrency(monthlySavings);
  document.getElementById('yearlySavings').textContent  = formatCurrency(yearlySavings);
  document.getElementById('fiveYearSavings').textContent = formatCurrency(fiveYearSavings);
  document.getElementById('co2Saved').textContent       = Math.round(co2PerYear) + ' kg';

  // ---- COMPARISON TABLE ----
  const tbody = document.getElementById('comparison-body');
  tbody.innerHTML = `
    <tr>
      <td>Fuel/Energy Cost/Month</td>
      <td>₹${Math.round(petrolCostPerMonth).toLocaleString('en-IN')}</td>
      <td>₹${Math.round(evCostPerMonth).toLocaleString('en-IN')}</td>
    </tr>
    <tr>
      <td>Maintenance/Month</td>
      <td>₹${petrolMaintMonthly.toLocaleString('en-IN')}</td>
      <td>₹${evMaintenance.toLocaleString('en-IN')}</td>
    </tr>
    <tr>
      <td><strong>Total Monthly Cost</strong></td>
      <td><strong>₹${Math.round(totalPetrolMonthly).toLocaleString('en-IN')}</strong></td>
      <td><strong>₹${Math.round(totalEvMonthly).toLocaleString('en-IN')}</strong></td>
    </tr>
    <tr>
      <td>Daily Distance</td>
      <td colspan="2" style="color:var(--text-muted)">${distance} km/day</td>
    </tr>
  `;

  // ---- BAR CHART ----
  const chartContainer = document.getElementById('bar-chart');
  chartContainer.innerHTML = '';

  const petrolYearlyTotal = totalPetrolMonthly * 12;
  const evYearlyTotal     = totalEvMonthly * 12;
  const maxVal = Math.max(petrolYearlyTotal, evYearlyTotal) * 1.1;
  const chartHeight = 160;

  for (let yr = 1; yr <= 5; yr++) {
    const petrolH = Math.round((petrolYearlyTotal * yr / (maxVal * 5)) * chartHeight);
    const evH     = Math.round((evYearlyTotal * yr / (maxVal * 5)) * chartHeight);

    const group = document.createElement('div');
    group.className = 'bar-group';

    group.innerHTML = `
      <div class="bar-group-inner">
        <div class="bar petrol-bar" style="height:${petrolH}px"></div>
        <div class="bar ev-bar" style="height:${evH}px"></div>
      </div>
      <span class="bar-label">Year ${yr}</span>
    `;
    chartContainer.appendChild(group);
  }

  // ---- VERDICT ----
  const verdictEl = document.getElementById('verdict-text');
  if (monthlySavings > 0) {
    verdictEl.innerHTML = `
      Switching to an EV saves you <strong>₹${Math.round(monthlySavings).toLocaleString('en-IN')}/month</strong>,
      which adds up to <strong>₹${Math.round(yearlySavings).toLocaleString('en-IN')} per year</strong>.
      Over 5 years, you could save <strong>₹${Math.round(fiveYearSavings).toLocaleString('en-IN')}</strong>!
      Plus, you'll reduce about <strong>${Math.round(co2PerYear)} kg of CO₂</strong> emissions every year. 🌿
    `;
  } else {
    verdictEl.innerHTML = `
      Based on your inputs, the EV option is ₹${Math.abs(Math.round(monthlySavings)).toLocaleString('en-IN')}/month
      more expensive. Consider reducing electricity cost or increasing usage for better savings.
    `;
    document.querySelector('.verdict-box').style.borderColor = 'rgba(255,107,53,0.3)';
    document.querySelector('.verdict-icon').textContent = '💡';
  }

  // ---- SHOW RESULTS ----
  const resultsSection = document.getElementById('results');
  resultsSection.style.display = 'block';

  setTimeout(() => {
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);

  // Animate result cards
  const cards = document.querySelectorAll('.result-card');
  cards.forEach((card, i) => {
    setTimeout(() => card.classList.add('visible'), i * 120);
  });
}

// Format number as Indian Rupee string
function formatCurrency(amount) {
  const rounded = Math.round(amount);
  return '₹' + rounded.toLocaleString('en-IN');
}

// Reset form and hide results
function resetForm() {
  document.getElementById('distance').value = '';
  document.getElementById('petrolMileage').value = '';
  document.getElementById('petrolPrice').value = '';
  document.getElementById('evEfficiency').value = '';
  document.getElementById('electricityCost').value = '';
  document.getElementById('evMaintenance').value = '';

  const resultsSection = document.getElementById('results');
  resultsSection.style.display = 'none';

  document.querySelectorAll('.result-card').forEach(c => c.classList.remove('visible'));

  window.scrollTo({ top: 0, behavior: 'smooth' });
}
