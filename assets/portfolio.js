const filters = document.querySelector('.filters');
if (filters) {
  filters.hidden = false;
  const cards = [...document.querySelectorAll('.project-card')];
  const status = document.querySelector('#filter-status');
  filters.addEventListener('click', event => {
    const button = event.target.closest('button[data-filter]');
    if (!button) return;
    const selection = button.dataset.filter;
    filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    cards.forEach(card => { card.hidden = selection !== 'all' && card.dataset.category !== selection; });
    const count = cards.filter(card => !card.hidden).length;
    status.textContent = `${count} ${count === 1 ? 'project' : 'projects'} shown.`;
  });
}
const printButton = document.querySelector('.print-button');
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener('click', () => window.print());
}

// Content stays visible when motion is reduced or observation is unavailable.
const timelineSteps = [...document.querySelectorAll('.timeline-step')];
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
if (timelineSteps.length && !motionPreference.matches && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        reveal.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  timelineSteps.forEach(step => {
    step.classList.add('will-reveal');
    reveal.observe(step);
  });
  motionPreference.addEventListener('change', event => {
    if (event.matches) {
      reveal.disconnect();
      timelineSteps.forEach(step => step.classList.remove('will-reveal'));
    }
  });
}

/* Reversible scroll-driven illustrative data journey; no external dependencies. */
(() => {
 const track=document.querySelector('.journey-track');
 if(!track) return;
 const panel=track.querySelector('.journey-panel'), svg=track.querySelector('svg'), title=track.querySelector('h2'), stage=track.querySelector('.journey-stage'), bar=track.querySelector('.journey-progress i');
 const ns='http://www.w3.org/2000/svg', count=96;
 const points=Array.from({length:count},(_,i)=>{const el=document.createElementNS(ns,'circle');el.setAttribute('r',i%7===0?'3':'2');el.setAttribute('fill',i%7===0?'#d1f8e5':'#65e3b0');svg.appendChild(el);return el;});
 const labels=['Raw data.','Structured information.','Clear business insight.','Connected intelligence.'];
 function pos(i,k){if(k===0)return [25+(i*71.37)%350,20+(i*43.21)%190];if(k===1)return [38+(i%12)*29,35+Math.floor(i/12)*23];if(k===2){const col=i%8,row=Math.floor(i/8),heights=[4,6,8,5,9,7,10,12];return [45+col*44+(row>=heights[col]?8:0),205-Math.min(row,heights[col]-1)*15];}const a=i*2.39996,r=25+(i%12)*6;return [200+Math.cos(a)*r*1.65,115+Math.sin(a)*r];}
 let queued=false;
 function draw(){queued=false;const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;const rect=track.getBoundingClientRect(),top=parseFloat(getComputedStyle(panel).top)||0;const p=reduced?2/3:Math.max(0,Math.min(1,(top-rect.top)/Math.max(1,track.offsetHeight-panel.offsetHeight)));const k=Math.min(2,Math.floor(p*3)),t=p*3-k,e=t*t*(3-2*t);points.forEach((el,i)=>{const a=pos(i,k),b=pos(i,k+1);el.setAttribute('cx',a[0]+(b[0]-a[0])*e);el.setAttribute('cy',a[1]+(b[1]-a[1])*e);});const s=Math.round(p*3);title.textContent=labels[s];stage.textContent='0'+(s+1)+' / 04';bar.style.width=(p*100)+'%';}
 function schedule(){if(!queued){queued=true;requestAnimationFrame(draw);}}
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',schedule);draw();
})();

/* Additional spatial scene and scroll-linked project entrance. */
(() => {
 const track=document.querySelector('.journey-track');if(!track)return;
 const panel=track.querySelector('.journey-panel'),svg=track.querySelector('svg');
 const ns='http://www.w3.org/2000/svg';
 const layer=document.createElementNS(ns,'g');svg.insertBefore(layer,svg.firstChild);
 const buildings=[];
 for(let i=0;i<18;i++){const x=35+(i%6)*55+Math.floor(i/6)*13,y=155+Math.floor(i/6)*23,h=22+(i*17%65),w=24,d=12;const g=document.createElementNS(ns,'g');g.innerHTML='<path d="M'+x+' '+y+'v-'+h+'h'+w+'v'+h+'Z" fill="#235a43" stroke="#65e3b0"/><path d="M'+x+' '+(y-h)+'l'+d+' -8h'+w+'l-'+d+' 8Z" fill="#80d9af"/><path d="M'+(x+w)+' '+y+'v-'+h+'l'+d+' -8v'+h+'Z" fill="#173e30" stroke="#65e3b0"/>';layer.appendChild(g);buildings.push(g);}
 const cards=[...document.querySelectorAll('.project-card')];let pending=false;
 function render(){pending=false;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const p=Math.max(0,Math.min(1,((parseFloat(getComputedStyle(panel).top)||0)-track.getBoundingClientRect().top)/Math.max(1,track.offsetHeight-panel.offsetHeight)));const city=reduced?0:Math.max(0,1-Math.abs(p-.72)/.16);layer.style.opacity=city;buildings.forEach((g,i)=>{g.setAttribute('transform','translate(0 '+((1-city)*(20+i%3*8))+')');});svg.querySelectorAll('circle').forEach(c=>c.style.opacity=1-city*.85);if(city>.6)panel.querySelector('h2').textContent='Location shapes value.';cards.forEach((c,i)=>{const q=reduced?1:Math.max(0,Math.min(1,(innerHeight-c.getBoundingClientRect().top+parseFloat(c.style.getPropertyValue('--entry')||0))/180));c.style.setProperty('--entry',((1-q)*35)+'px');c.style.setProperty('--entry-opacity',.65+.35*q);});}
 function schedule(){if(!pending){pending=true;requestAnimationFrame(render);}}addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);render();
})();
