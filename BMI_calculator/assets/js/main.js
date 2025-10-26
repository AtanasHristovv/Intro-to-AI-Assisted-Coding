(function(){
  const form = document.getElementById('bmi-form');
  const resultEl = document.getElementById('result');
  const bmiEl = document.getElementById('bmi');
  const categoryEl = document.getElementById('bmi-category');
  const progressEl = document.getElementById('bmi-progress');
  const adviceEl = document.getElementById('advice');
  const resetBtn = document.getElementById('reset');

  function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }

  function getCategory(bmi){
    if (bmi < 18.5) return {name:'Underweight', cls:'underweight', advice:'Consider gaining weight with nutrient-dense foods and strength training.'};
    if (bmi < 25) return {name:'Normal', cls:'normal', advice:'Great — maintain a balanced diet and regular activity.'};
    if (bmi < 30) return {name:'Overweight', cls:'overweight', advice:'Consider a mix of cardio and strength training and adjust calorie intake.'};
    return {name:'Obesity', cls:'obesity', advice:'Consult a healthcare professional for personalised advice.'};
  }

  // Map BMI (12..40) to 0..100 for the bar
  function bmiToPercent(bmi){
    const min = 12, max = 40;
    const pct = ((bmi - min) / (max - min)) * 100;
    return clamp(pct, 0, 100);
  }

  function calculateAndShow({age, gender, height, weight}){
    // Basic validation
    if (!age || age <= 0 || !height || height <= 0 || !weight || weight <= 0){
      alert('Please enter valid age, height and weight values.');
      return null;
    }

    const heightM = height / 100;
    const bmi = weight / (heightM * heightM);
    const bmiRounded = Math.round(bmi * 10) / 10;

    const cat = getCategory(bmiRounded);

    // Update UI
    bmiEl.textContent = bmiRounded.toFixed(1);
    categoryEl.textContent = cat.name + (gender ? ` • ${gender}` : '');
    categoryEl.className = 'bmi-category ' + cat.cls;

    const pct = bmiToPercent(bmiRounded);
    // Animate needle on the SVG gauge
    try{
      const needleGroup = document.getElementById('gauge-needle-group');
      // Map pct (0..100) to angle (-90 .. 90)
      const angle = (pct / 100) * 180 - 90;
      if (needleGroup) {
        needleGroup.setAttribute('transform', `rotate(${angle} 100 100)`);
      }
      // color the needle, glow and pivot to match category
      const needle = document.getElementById('gauge-needle');
      const glow = document.getElementById('gauge-needle-glow');
      const pivot = document.getElementById('gauge-pivot');
      const colorMap = {underweight:'#2563eb', normal:'#059669', overweight:'#f97316', obesity:'#dc2626'};
      const color = colorMap[cat.cls] || '#111';
      if (needle) needle.setAttribute('stroke', color);
      if (glow) glow.setAttribute('stroke', color);
      if (pivot) pivot.setAttribute('fill', color);
      // add a normal-range class for subtle extra glow
      const svg = document.querySelector('.gauge-svg');
      if (svg){
        const group = svg.parentElement;
        if (group){
          group.classList.remove('gauge-glow-normal','gauge-glow-danger');
          if (cat.cls === 'normal') group.classList.add('gauge-glow-normal');
          else group.classList.add('gauge-glow-danger');
        }
      }
    }catch(e){ /* ignore if SVG not present */ }

    adviceEl.textContent = cat.advice;
    resultEl.classList.remove('hidden');

    // Save last values (optional convenience)
    try{ localStorage.setItem('bmi_last', JSON.stringify({age,gender,height,weight,bmi:bmiRounded})); }catch(e){}

    return bmiRounded;
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    const age = Number(document.getElementById('age').value);
    const height = Number(document.getElementById('height').value);
    const weight = Number(document.getElementById('weight').value);
    const gender = (document.querySelector('input[name="gender"]:checked')||{}).value || 'other';
    calculateAndShow({age,gender,height,weight});
  });

  resetBtn.addEventListener('click', function(){
    form.reset();
    resultEl.classList.add('hidden');
    // reset SVG needle to leftmost
    try{ const ng = document.getElementById('gauge-needle-group'); if (ng) ng.setAttribute('transform', 'rotate(-90 100 100)'); }catch(e){}
    categoryEl.className = 'bmi-category';
    bmiEl.textContent = '--';
    adviceEl.textContent = '';
  });

  // Self-test harness: run a sequence of BMI values using a fixed height
  const selfTestBtn = document.getElementById('selftest');
  const selfTestResults = document.getElementById('selftest-results');
  if (selfTestBtn){
    selfTestBtn.addEventListener('click', async function(){
      const tests = [12, 18.5, 24.9, 25, 29.9, 30, 40];
      selfTestResults.innerHTML = '';
      const height = 170; // fixed height in cm to compute weights
      for (let i=0;i<tests.length;i++){
        const expected = tests[i];
        const weight = +(expected * Math.pow(height/100,2)).toFixed(1);
        // set form values
        document.getElementById('age').value = 30;
        document.getElementById('height').value = height;
        document.getElementById('weight').value = weight;
        // run calculation and wait for animation
        const result = calculateAndShow({age:30, gender:'other', height, weight});
        // verify result within 0.2 tolerance
        const pass = Math.abs(result - expected) < 0.21;
        const node = document.createElement('div');
        node.innerHTML = `Test BMI ${expected}: weight=${weight}kg — <span class="${pass? 'pass':'fail'}">${pass? 'PASS':'FAIL'} (${result})</span>`;
        selfTestResults.appendChild(node);
        // wait for the needle animation to finish
        await new Promise(r => setTimeout(r, 900));
      }
      // final note
      const note = document.createElement('div');
      note.style.marginTop = '8px';
      note.textContent = 'Self-test completed. Needle should move to each BMI and color according to category.';
      selfTestResults.appendChild(note);
    });
  }

  // Restore last values if available
  try{
    const last = JSON.parse(localStorage.getItem('bmi_last'));
    if (last){
      document.getElementById('age').value = last.age || '';
      document.getElementById('height').value = last.height || '';
      document.getElementById('weight').value = last.weight || '';
      const g = last.gender || 'other';
      const radio = document.querySelector(`input[name="gender"][value="${g}"]`);
      if (radio) radio.checked = true;
    }
  }catch(e){}
})();