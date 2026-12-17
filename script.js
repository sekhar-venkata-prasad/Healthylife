document.addEventListener('DOMContentLoaded',()=>{
  // Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile nav toggle (guarded)
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  if(toggle && nav){
    toggle.addEventListener('click',()=>{
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.style.display = expanded ? '' : 'flex';
    });
  }

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href=a.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior:'smooth',block:'start'});
      }
    })
  });

  // BMI calculator (guarded)
  const bmiForm = document.getElementById('bmi-form');
  if(bmiForm){
    bmiForm.addEventListener('submit', e=>{
      e.preventDefault();
      const h = Number(document.getElementById('height').value);
      const w = Number(document.getElementById('weight').value);
      if(!h||!w){displayBMI('Please enter valid height and weight.');return}
      const m = h/100;
      const bmi = (w/(m*m));
      let category='';
      let statusClass='';
      let statusEmoji='';
      let recommendation='';
      if(bmi<18.5){ category='Underweight'; statusClass='status-underweight'; statusEmoji='⚠️'; recommendation='Consider nutrient-dense meals and consult a professional.' }
      else if(bmi<25){ category='Normal'; statusClass='status-normal'; statusEmoji='✅'; recommendation='Maintain your current habits for continued health.' }
      else if(bmi<30){ category='Overweight'; statusClass='status-overweight'; statusEmoji='⚠️'; recommendation='Consider increasing physical activity and maintaining a balanced diet.' }
      else{ category='Obese'; statusClass='status-obese'; statusEmoji='⚠️'; recommendation='Consult a healthcare professional for personalized guidance.' }
      renderBMIResult(bmi.toFixed(1), category, statusClass, statusEmoji, recommendation);
    });
  }
  function displayBMI(msg){
    const container = document.getElementById('bmi-result');
    container.innerHTML = '';
    const p = document.createElement('div');
    p.className = 'bmi-small';
    p.textContent = msg;
    container.appendChild(p);
  }

  function renderBMIResult(value, category, statusClass, statusEmoji, recommendation){
    const container = document.getElementById('bmi-result');
    container.innerHTML = '';
    const card = document.createElement('div');
    card.className = 'bmi-result-card';

    const left = document.createElement('div');
    left.className = 'bmi-result-left';
    const title = document.createElement('h3');
    title.textContent = 'BMI RESULT';
    const val = document.createElement('div');
    val.className = 'bmi-result-value';
    val.textContent = value;
    const status = document.createElement('div');
    status.className = 'bmi-result-status ' + statusClass;
    status.textContent = `${statusEmoji}  ${category.toUpperCase()}`;

    left.appendChild(title);
    left.appendChild(val);
    left.appendChild(status);

    const right = document.createElement('div');
    right.className = 'bmi-result-right';
    const rangeLabel = document.createElement('div');
    rangeLabel.className = 'bmi-small';
    rangeLabel.textContent = 'Healthy BMI Range:';
    const range = document.createElement('div');
    range.className = 'bmi-range';
    range.textContent = '18.5 - 24.9';
    const recLabel = document.createElement('div');
    recLabel.className = 'bmi-small';
    recLabel.style.marginTop = '0.6rem';
    recLabel.textContent = 'Recommendation:';
    const rec = document.createElement('div');
    rec.className = 'bmi-small';
    rec.style.fontWeight = '600';
    rec.style.marginTop = '0.25rem';
    rec.textContent = recommendation;

    right.appendChild(rangeLabel);
    right.appendChild(range);
    right.appendChild(recLabel);
    right.appendChild(rec);

    card.appendChild(left);
    card.appendChild(right);
    container.appendChild(card);
  }

  // Tips rotator
  const tips = [
    'Start with a protein-rich breakfast.',
    'Stay hydrated—carry a water bottle.',
    'Combine cardio with strength training.',
    'Aim for consistent sleep schedule.',
    'Include colorful vegetables in every meal.'
  ];
  const tipEl = document.querySelector('#tips-rotator .tip');
  if(tipEl){
    let i=0;setInterval(()=>{i=(i+1)%tips.length;tipEl.textContent=tips[i]},5000);
  }

  // Contact form simple handler (uses mailto fallback)
  const contact = document.getElementById('contact-form');
  if(contact){
    contact.addEventListener('submit', e=>{
      e.preventDefault();
      const name=document.getElementById('name').value.trim();
      const email=document.getElementById('email').value.trim();
      const message=document.getElementById('message').value.trim();
      if(!name||!email||!message){alert('Please complete the form.');return}
      const subject = encodeURIComponent('HealthyLife Contact from '+name);
      const body = encodeURIComponent(message + '\n\nFrom: ' + name + ' ('+email+')');
      window.location.href = `mailto:hello@healthylife.example?subject=${subject}&body=${body}`;
    });
  }

  // Header background blur on scroll and active nav link (scroll spy)
  const header = document.querySelector('.site-header');
  const navLinks = Array.from(document.querySelectorAll('.nav a'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  const onScroll = ()=>{
    if(window.scrollY > 20) header.classList.add('scrolled'); else header.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, {passive:true});

  // IntersectionObserver for scroll spy
  if(sections.length && navLinks.length){
    const spy = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          const id = entry.target.id;
          navLinks.forEach(a=>{
            a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
          });
        }
      });
    },{threshold:0.55});
    sections.forEach(s=>spy.observe(s));
  }

  // Reveal animation for cards using IntersectionObserver
  const cards = Array.from(document.querySelectorAll('.card'));
  if(cards.length){
    cards.forEach(c=>c.classList.add('reveal'));
    const rev = new IntersectionObserver((entries, obs)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },{threshold:0.12});
    cards.forEach(c=>rev.observe(c));
  }
});
