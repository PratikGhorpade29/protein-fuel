// Protein Fuel — interactions

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Sticky navbar shadow
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
  document.getElementById('scrollTop').classList.toggle('show', window.scrollY > 400);
});

// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// Theme toggle
const themeBtn = document.getElementById('themeToggle');
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('light');
  document.body.classList.toggle('dark');
  themeBtn.textContent = document.body.classList.contains('light') ? '☀️' : '🌙';
});

// Scroll to top
document.getElementById('scrollTop').addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));

// Food cards
const foods = [
  {name:'Eggs', img:'pf_eggs.jpg', protein:'13g / 100g', desc:'Complete amino acid profile — perfect for muscle repair and breakfast fuel.'},
  {name:'Chicken Breast', img:'pf_chicken.jpg', protein:'31g / 100g', desc:'Lean, affordable powerhouse — the bodybuilder\'s staple for clean bulking.'},
  {name:'Fish', img:'pf_fish.jpg', protein:'25g / 100g', desc:'Omega-3 + lean protein for recovery, joint health and lean muscle gain.'},
  {name:'Milk', img:'pf_milk.jpg', protein:'8g / 250ml', desc:'Casein + whey blend with calcium for steady overnight muscle synthesis.'},
  {name:'Paneer', img:'pf_paneer.jpg', protein:'18g / 100g', desc:'Slow-digesting protein with calcium — ideal for vegetarian gym-goers.'},
  {name:'Soybean', img:'pf_soybean.jpg', protein:'36g / 100g', desc:'Plant-based complete protein loaded with fiber and iron.'},
  {name:'Dry Fruits', img:'pf_dryfruits.jpg', protein:'20g / 100g', desc:'Almonds, cashews and walnuts — protein + healthy fats for energy.'},
];
const foodCards = document.getElementById('foodCards');
foodCards.innerHTML = foods.map(f => `
  <article class="glass food-card reveal">
    <img src="${f.img}" alt="${f.name}" loading="lazy" />
    <div class="food-body">
      <span class="protein-tag">${f.protein}</span>
      <h3>${f.name}</h3>
      <p>${f.desc}</p>
    </div>
  </article>`).join('');

// Plans
const plans = [
  {n:'01', name:'Weight Gain Plan', items:['3500+ kcal/day','150g+ protein','5 meals','Compound lifts 5x/week']},
  {n:'02', name:'Gym Diet', items:['2800 kcal/day','180g protein','Pre/post workout meals','High carb training days']},
  {n:'03', name:'Lean Muscle Diet', items:['2400 kcal/day','200g protein','Low sugar','Push/Pull/Legs split']},
  {n:'04', name:'Fat Loss Diet', items:['1900 kcal/day','160g protein','High fiber','HIIT + strength training']},
];
document.getElementById('planCards').innerHTML = plans.map(p => `
  <div class="glass plan reveal">
    <span class="num">${p.n}</span>
    <h3>${p.name}</h3>
    <ul>${p.items.map(i => `<li>${i}</li>`).join('')}</ul>
  </div>`).join('');

// BMI Calculator
document.getElementById('calcBmi').addEventListener('click', () => {
  const h = parseFloat(document.getElementById('height').value);
  const w = parseFloat(document.getElementById('weight').value);
  const out = document.getElementById('bmiResult');
  if (!h || !w || h < 50 || w < 20) {
    out.textContent = 'Please enter valid height and weight.';
    return;
  }
  const bmi = (w / Math.pow(h/100, 2)).toFixed(1);
  let cat = '';
  if (bmi < 18.5) cat = 'Underweight — focus on weight gain plan.';
  else if (bmi < 25) cat = 'Normal — perfect for lean muscle plan.';
  else if (bmi < 30) cat = 'Overweight — try the fat loss diet.';
  else cat = 'Obese — start with fat loss + daily walking.';
  out.innerHTML = `Your BMI: <span class="grad">${bmi}</span><br/><small>${cat}</small>`;
});

// Contact form
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('formStatus').textContent = '✓ Message sent! We\'ll be in touch.';
  e.target.reset();
});

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => en.isIntersecting && en.target.classList.add('in'));
}, {threshold:0.12});
document.querySelectorAll('.section, .reveal, .glass, .about-images, h2').forEach(el => {
  el.classList.add('reveal');
  io.observe(el);
});
