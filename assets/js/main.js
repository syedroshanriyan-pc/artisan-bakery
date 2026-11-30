(() => {
  'use strict';
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  const WHATSAPP = '910000000000';
  const cakes = [
    {id:1,name:'Chocolate Truffle',collection:'CHOCOLATE COLLECTION',category:'chocolate',price:'Starting from ₹1,800/kg',image:'assets/img/product-chocolate-1.png',theme:['#211512','#6a3c30'],decor:'chocolate'},
    {id:2,name:'Chocolate Raspberry',collection:'CHOCOLATE COLLECTION',category:'chocolate',price:'Starting from ₹1,800/kg',image:'assets/img/new-cake-5.png',theme:['#32151e','#8d3c52'],decor:'raspberry'},
    {id:3,name:'Matilda Chocolate',collection:'CHOCOLATE COLLECTION',category:'chocolate',price:'Starting from ₹1,800/kg',image:'assets/img/product-chocolate-3.png',theme:['#1b1210','#4f2a22'],decor:'chocolate'},
    {id:4,name:'Black Forest',collection:'CHOCOLATE COLLECTION',category:'chocolate',price:'Starting from ₹1,800/kg',image:'assets/img/new-cake-3.png',theme:['#281318','#6c202a'],decor:'cherry'},
    {id:5,name:'Whipped Caramel Chocolate Ganache',collection:'CHOCOLATE COLLECTION',category:'chocolate',price:'Starting from ₹1,800/kg',image:'assets/img/product-chocolate-2.png',theme:['#2b1b17','#8a5736'],decor:'caramel'},
    {id:6,name:'Espresso Cake',collection:'CHOCOLATE COLLECTION',category:'chocolate',price:'Starting from ₹1,800/kg',image:'assets/img/home-cake-4.png',theme:['#1c1210','#4a2c21'],decor:'coffee'},
    {id:7,name:'Marble Cake with Chocolate Ganache',collection:'CHOCOLATE COLLECTION',category:'chocolate',price:'Starting from ₹1,800/kg',image:'assets/img/new-cake-1.png',theme:['#e9dfd5','#624139'],decor:'chocolate'},
    {id:8,name:'Berry Berry',collection:'VANILLA COLLECTION',category:'vanilla',price:'Starting from ₹1,600/kg',image:'assets/img/product-strawberry-3.png',theme:['#4d2230','#b86478'],decor:'berry'},
    {id:9,name:'Pineapple Cake',collection:'VANILLA COLLECTION',category:'vanilla',price:'Starting from ₹1,600/kg',image:'assets/img/product-others-3.png',theme:['#6e5430','#d3a553'],decor:'pineapple'},
    {id:10,name:'Mixed Fruits Cake',collection:'VANILLA COLLECTION',category:'vanilla',price:'Starting from ₹1,600/kg',image:'assets/img/product-strawberry-1.png',theme:['#593c30','#d58b68'],decor:'berry'},
    {id:11,name:'White Chocolate Raspberry',collection:'VANILLA COLLECTION',category:'vanilla',price:'Starting from ₹1,600/kg',image:'assets/img/product-vanilla-2.png',theme:['#eee7dc','#9b5667'],decor:'raspberry'},
    {id:12,name:'Caramel Cake',collection:'VANILLA COLLECTION',category:'vanilla',price:'Starting from ₹1,600/kg',image:'assets/img/product-dried-fruit-3.png',theme:['#624021','#c58b4e'],decor:'caramel'},
    {id:13,name:'Old School Vanilla Cake with Pastry Cream',collection:'VANILLA COLLECTION',category:'vanilla',price:'Starting from ₹1,600/kg',image:'assets/img/product-vanilla-3.png',theme:['#eee5d6','#c7a875'],decor:'vanilla'},
    {id:14,name:'Chocolate Bar Cheesecake',collection:'SIGNATURE',category:'signature',price:'₹2,500/kg',image:'assets/img/chocolate-bar-cheesecake.png',theme:['#e8ddd2','#54332a'],decor:'chocolate'}
  ];
  const $ = (s,root=document) => root.querySelector(s);
  const $$ = (s,root=document) => [...root.querySelectorAll(s)];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch = window.matchMedia('(pointer: coarse)').matches;

  const stage=$('#cakeStage'), productStage=$('#productStage'), titleOne=$('#titleLineOne'), titleTwo=$('#titleLineTwo');
  const background=$('#ambientBackground'), glow=$('#ambientGlow'), midLayer=$('#depthMid'), frontLayer=$('#depthFront'), backLayer=$('#depthBack');
  const productName=$('#productName'), productCollection=$('#productCollection'), productPrice=$('#productPrice'), productIndexLabel=$('#productIndexLabel');
  const productCta=$('#productCta'), currentNumber=$('#currentNumber'), progressFill=$('#progressFill'), productDetails=$('#productDetails');
  const products=[]; let activeIndex=0, lastRenderedIndex=-1, st=null;

  const splitTitle=name=>{const words=name.toUpperCase().split(' ');if(words.length<=2)return[words[0]||'',words[1]||''];const mid=Math.ceil(words.length/2);return[words.slice(0,mid).join(' '),words.slice(mid).join(' ')]};
  const hexToRgb=hex=>{const n=parseInt(hex.slice(1),16);return{r:(n>>16)&255,g:(n>>8)&255,b:n&255}};
  const mixHex=(a,b,t)=>{const A=hexToRgb(a),B=hexToRgb(b);return`rgb(${Math.round(A.r+(B.r-A.r)*t)},${Math.round(A.g+(B.g-A.g)*t)},${Math.round(A.b+(B.b-A.b)*t)})`};
  const waFor=c=>`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hello Artisan Bakery, I would like to enquire about ${c.name}.`)}`;

  const decorTypes={chocolate:['shard','shard','dot','shard'],raspberry:['berry','berry','shard','dot'],cherry:['berry','berry','shard'],caramel:['gold','gold','dot','shard'],coffee:['coffee','coffee','shard','dot'],berry:['berry','berry','berry','dot'],pineapple:['pine','pine','gold','dot'],vanilla:['gold','dot','dot','shard']};
  function buildDecor(layer,type,index,depth){layer.innerHTML='';(decorTypes[type]||decorTypes.chocolate).forEach((kind,j)=>{const el=document.createElement('span');el.className=`float-object float-${kind}`;el.style.left=`${10+((index*17+j*23)%78)}%`;el.style.top=`${12+((index*11+j*19)%72)}%`;el.dataset.depth=depth;el.dataset.phase=(index*1.13+j*.77).toFixed(2);el.dataset.amp=(5+j*2.5).toFixed(1);el.dataset.rot=((5+j*4)*(j%2?1:-1)).toFixed(1);layer.appendChild(el)})}

  cakes.forEach((cake,i)=>{const item=document.createElement('div');item.className='cake-product';item.dataset.index=i;item.setAttribute('aria-hidden',i===0?'false':'true');const img=document.createElement('img');img.src=cake.image;img.alt=`${cake.name} — Artisan Bakery`;img.loading=i<2?'eager':'lazy';img.decoding='async';item.appendChild(img);productStage.appendChild(item);products.push(item)});

  function updateDecor(i){const c=cakes[i];buildDecor(backLayer,c.decor,i,.2);buildDecor(midLayer,c.decor,i,.6);buildDecor(frontLayer,c.decor,i,1.35)}
  function updateInfo(i){const c=cakes[i];activeIndex=i;productName.textContent=c.name;productCollection.textContent=c.collection;productPrice.textContent=c.price;productIndexLabel.textContent=`${String(i+1).padStart(2,'0')} — 14`;currentNumber.textContent=String(i+1).padStart(2,'0');productCta.href=waFor(c);const[a,b]=splitTitle(c.name);titleOne.textContent=a;titleTwo.textContent=b;if(i!==lastRenderedIndex){updateDecor(i);products.forEach((p,n)=>p.setAttribute('aria-hidden',n===i?'false':'true'));lastRenderedIndex=i}}

  function applyScene(progress){
    progress=Math.max(0,Math.min(1,progress));
    const scaled=progress*(cakes.length-1),base=Math.min(cakes.length-2,Math.max(0,Math.floor(scaled))),local=scaled-base,next=Math.min(cakes.length-1,base+1);
    // Sequential hand-off: the outgoing cake is fully gone before the next cake appears.
    // This intentionally avoids crossfading/stacking product images on top of one another.
    const HOLD_END=.72, EXIT_END=.84;
    let visibleIndex=base;
    if(progress>=.99999) visibleIndex=13;
    else if(local>=EXIT_END) visibleIndex=next;

    products.forEach((p,i)=>{
      let opacity=0,scale=.82,y=60,rotation=i%2?4:-4,z=0;
      if(progress>=.99999 && i===13){
        opacity=1; scale=1; y=0; rotation=0; z=6;
      } else if(i===base){
        if(local < HOLD_END){
          opacity=1; scale=1; y=0; rotation=0; z=6;
        } else if(local < EXIT_END){
          const exit=(local-HOLD_END)/(EXIT_END-HOLD_END);
          opacity=1-exit; scale=1+.1*exit; y=-40*exit; rotation=(i%2?1:-1)*3*exit; z=6;
        }
      } else if(i===next && local>=EXIT_END){
        const enter=Math.min(1,(local-EXIT_END)/(1-EXIT_END));
        opacity=enter; scale=.82+.18*enter; y=60-60*enter; rotation=(i%2?-4:4)*(1-enter); z=6;
      }
      gsap.set(p,{opacity,scale,xPercent:-50,yPercent:-50,y,rotation,zIndex:z});
    });
    updateInfo(visibleIndex);
    const a=cakes[base],b=cakes[next],t=local;const bg1=mixHex(a.theme[0],b.theme[0],t),bg2=mixHex(a.theme[1],b.theme[1],t);background.style.background=`linear-gradient(135deg,${bg1},${bg2})`;const g=hexToRgb(mixHex(a.theme[1],b.theme[1],Math.min(1,t*.9)));glow.style.background=`radial-gradient(circle at ${54+Math.sin(progress*5)*7}% ${42+Math.cos(progress*4)*5}%,rgba(255,255,255,.12),transparent 27%),radial-gradient(circle at 76% 27%,rgba(${g.r},${g.g},${g.b},.18),transparent 24%)`;progressFill.style.width=`${progress*100}%`;
    if(!reduced){$$('.float-object').forEach(el=>{const d=+el.dataset.depth,phase=+el.dataset.phase,amp=+el.dataset.amp,rot=+el.dataset.rot;gsap.set(el,{x:Math.sin(progress*13*d+phase)*amp*2,y:Math.cos(progress*10*d+phase)*amp,rotation:Math.sin(progress*8*d+phase)*rot,scale:1+(d-.6)*.08})})}
  }
  updateInfo(0);

  const master=gsap.timeline({paused:true});master.to({value:0},{value:1,duration:14,ease:'none',onUpdate(){applyScene(master.progress())}});
  st=ScrollTrigger.create({trigger:'.cake-experience',start:'top top',end:'bottom bottom',pin:stage,scrub:window.matchMedia('(pointer: coarse)').matches ? 0.18 : 0.3,invalidateOnRefresh:true,anticipatePin:1,onUpdate:self=>master.progress(self.progress),onRefresh:self=>master.progress(self.progress)});

  function scrollToCake(index){const i=Math.max(0,Math.min(cakes.length-1,index));if(!st)return;const ratio=i/(cakes.length-1);window.scrollTo({top:st.start+(st.end-st.start)*ratio,behavior:'smooth'})}
  $('#prevCake').addEventListener('click',()=>scrollToCake(activeIndex-1));$('#nextCake').addEventListener('click',()=>scrollToCake(activeIndex+1));productDetails.addEventListener('click',()=>openProduct(activeIndex));

  function buildIndex(id,indices){const root=$(id);indices.forEach(i=>{const c=cakes[i],button=document.createElement('button');button.type='button';button.className='index-item';button.dataset.index=i;button.innerHTML=`<span>${String(i+1).padStart(2,'0')}</span><strong>${c.name}</strong><b>VIEW CAKE ↗</b>`;root.appendChild(button)});}
  buildIndex('#chocolateIndex',[0,1,2,3,4,5,6]);buildIndex('#vanillaIndex',[7,8,9,10,11,12]);
  const sig=$('#signatureIndex');sig.innerHTML='<span>14</span><strong>Chocolate Bar Cheesecake</strong><b>VIEW CAKE ↗</b>';sig.addEventListener('click',()=>scrollToCake(13));
  $$('.index-item').forEach(btn=>btn.addEventListener('click',()=>scrollToCake(+btn.dataset.index)));

  // Reference-site best part: filterable menu.
  $$('.filter').forEach(btn=>btn.addEventListener('click',()=>{const filter=btn.dataset.filter;$$('.filter').forEach(b=>b.classList.toggle('active',b===btn));$$('.index-group').forEach(group=>{group.classList.toggle('is-hidden',filter!=='all'&&group.dataset.group!==filter)})}));

  // Reference-site best part: product detail modal.
  let modalReturnFocus=null;
  const modal=$('#productModal'),modalImg=$('#modalImg'),modalCategory=$('#modalCategory'),modalTitle=$('#modalTitle'),modalPrice=$('#modalPrice'),modalDesc=$('#modalDesc'),modalOrder=$('#modalOrder');
  function openProduct(index){modalReturnFocus=document.activeElement;const c=cakes[Math.max(0,Math.min(13,index))];modalImg.src=c.image;modalImg.alt=`${c.name} — Artisan Bakery`;modalCategory.textContent=c.collection;modalTitle.textContent=c.name;modalPrice.textContent=c.price;modalDesc.textContent='Handcrafted Artisan Bakery menu item. Availability and custom requirements are confirmed by appointment and pre-order.';modalOrder.href=waFor(c);modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');$('#modalClose').focus()}
  function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');if(modalReturnFocus&&typeof modalReturnFocus.focus==='function')modalReturnFocus.focus();modalReturnFocus=null}
  $('#modalClose').addEventListener('click',closeModal);modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});

  // Developer credit modal — mirrors the product modal's open/close/focus-trap behaviour.
  const devModal=$('#devModal');let devReturnFocus=null;
  function openDevModal(){devReturnFocus=document.activeElement;devModal.classList.add('open');devModal.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');$('#devModalClose').focus()}
  function closeDevModal(){devModal.classList.remove('open');devModal.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');if(devReturnFocus&&typeof devReturnFocus.focus==='function')devReturnFocus.focus();devReturnFocus=null}
  $('#devCreditBtn').addEventListener('click',openDevModal);
  $('#devModalClose').addEventListener('click',closeDevModal);
  devModal.addEventListener('click',e=>{if(e.target===devModal)closeDevModal()});
  devModal.addEventListener('keydown',e=>{if(e.key!=='Tab'||!devModal.classList.contains('open'))return;const focusables=$$('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])',devModal);if(!focusables.length)return;const first=focusables[0],last=focusables[focusables.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});

  // Order form: creates a complete WhatsApp enquiry without fake checkout/payment.
  const orderCake=$('#orderCake');cakes.forEach(c=>{const o=document.createElement('option');o.value=c.name;o.textContent=`${String(c.id).padStart(2,'0')} · ${c.name} — ${c.price}`;orderCake.appendChild(o)});
  const orderAddon=$('#orderAddon');
  $$('.addon-row').forEach(row=>row.addEventListener('click',()=>{const addon=row.dataset.addon;orderAddon.value=addon==='Nutella'?'Nutella +₹300':addon==='Red Velvet'?'Red Velvet +₹300':addon==='Belgian Chocolate'?'Belgian Chocolate +₹300':'Lotus Biscoff +₹300';document.querySelector('#order').scrollIntoView({behavior:'smooth'});showToast(`${addon} selected for your enquiry`)}));
  $('#enquiryForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);const lines=[`Hello Artisan Bakery,`,``,`Name: ${f.get('name')}`,`WhatsApp / Phone: ${f.get('phone')}`,`Cake: ${f.get('cake')||'Not selected'}`,`Add-on: ${f.get('addon')||'None'}`,`Message: ${f.get('message')||'—'}`];window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`,'_blank','noopener');showToast('Opening WhatsApp with your enquiry')});

  $('#signatureView').addEventListener('click',()=>scrollToCake(13));

  // Touch-first cake exploration: swipe horizontally or tap the screen edges.
  const swipeHint=$('#swipeHint');
  let touchStartX=0,touchStartY=0,touchMoved=false,touchStartTime=0;
  const dismissSwipeHint=()=>{if(!swipeHint)return;swipeHint.classList.add('is-dismissed');try{sessionStorage.setItem('bakerySwipeHintSeen','1')}catch{}};
  try{if(sessionStorage.getItem('bakerySwipeHintSeen')==='1') swipeHint?.classList.add('is-dismissed')}catch{}
  const cakeFrame=$('.glass-frame');
  cakeFrame?.addEventListener('touchstart',e=>{if(!e.touches[0])return;touchStartX=e.touches[0].clientX;touchStartY=e.touches[0].clientY;touchMoved=false;touchStartTime=performance.now()},{passive:true});
  cakeFrame?.addEventListener('touchmove',e=>{if(!e.touches[0])return;const dx=e.touches[0].clientX-touchStartX,dy=e.touches[0].clientY-touchStartY;if(Math.abs(dx)>10||Math.abs(dy)>10)touchMoved=true},{passive:true});
  cakeFrame?.addEventListener('touchend',e=>{const t=e.changedTouches[0];if(!t)return;const dx=t.clientX-touchStartX,dy=t.clientY-touchStartY,dt=performance.now()-touchStartTime;const horizontal=Math.abs(dx)>Math.abs(dy)*1.25&&Math.abs(dx)>42&&dt<900;if(horizontal){dismissSwipeHint();scrollToCake(activeIndex+(dx<0?1:-1));return}if(!touchMoved&&dt<350){const edge=window.innerWidth*.16;if(t.clientX<=edge){dismissSwipeHint();scrollToCake(activeIndex-1)}else if(t.clientX>=window.innerWidth-edge){dismissSwipeHint();scrollToCake(activeIndex+1)}}},{passive:true});

  // Keep filter state accessible to assistive technology.
  $$('.filter').forEach(btn=>btn.setAttribute('aria-pressed',btn.classList.contains('active')?'true':'false'));
  $$('.filter').forEach(btn=>btn.addEventListener('click',()=>$$('.filter').forEach(b=>b.setAttribute('aria-pressed',b===btn?'true':'false'))));

  function showToast(message){const t=$('#toast');t.textContent=message;t.classList.add('show');clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove('show'),1800)}

  // Modal focus trap keeps keyboard users inside the dialog while it is open.
  modal.addEventListener('keydown',e=>{if(e.key!=='Tab'||!modal.classList.contains('open'))return;const focusables=$$('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])',modal);if(!focusables.length)return;const first=focusables[0],last=focusables[focusables.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});

  // Keyboard navigation, excluding typing contexts.
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(modal.classList.contains('open'))closeModal();if(devModal.classList.contains('open'))closeDevModal();return}if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName))return;if(e.key==='ArrowRight'){e.preventDefault();scrollToCake(activeIndex+1)}if(e.key==='ArrowLeft'){e.preventDefault();scrollToCake(activeIndex-1)}});

  // Mobile navigation.
  const menuToggle=$('#menuToggle'),mobileMenu=$('#mobileMenu');
  function closeMenu(){mobileMenu.classList.remove('is-open');menuToggle.setAttribute('aria-expanded','false');mobileMenu.setAttribute('aria-hidden','true');menuToggle.innerHTML='<i class="ri-menu-4-line"></i>';document.body.classList.remove('menu-open')}
  menuToggle.addEventListener('click',()=>{const open=!mobileMenu.classList.contains('is-open');if(open){mobileMenu.classList.add('is-open');menuToggle.setAttribute('aria-expanded','true');mobileMenu.setAttribute('aria-hidden','false');menuToggle.innerHTML='<i class="ri-close-line"></i>';document.body.classList.add('menu-open')}else closeMenu()});
  $$('.mobile-menu > a').forEach(a=>a.addEventListener('click',closeMenu));

  // Header active state and back-to-top. The header gains a quiet dark glass treatment
  // away from the hero so it remains readable over every light/dark section.
  const navLinks=$$('.desktop-nav a');const sections=$$('main section[id]');
  const activeObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')===`#${entry.target.id}`))}),{rootMargin:'-45% 0px -45% 0px'});sections.forEach(s=>activeObserver.observe(s));
  const header=$('#siteHeader');
  const syncHeader=()=>header.classList.toggle('is-scrolled',window.scrollY>24);
  syncHeader();
  const backTop=$('#backTop');
  const cakeExperience=$('.cake-experience');
  const inShowcase=()=>{
    if(!cakeExperience) return false;
    const r=cakeExperience.getBoundingClientRect();
    return r.top<=0 && r.bottom>window.innerHeight*0.15;
  };
  const syncFixedButtons=()=>{
    backTop.classList.toggle('visible',window.scrollY>700 && !inShowcase());
  };
  window.addEventListener('scroll',()=>{syncHeader();syncFixedButtons()},{passive:true});
  syncFixedButtons();
  backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

  // Desktop pointer parallax only for secondary layers.
  if(!reduced&&!touch){const frame=$('.glass-frame');let raf=0,tx=0,ty=0,cx=0,cy=0;frame.addEventListener('pointermove',e=>{const r=frame.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*10;ty=((e.clientY-r.top)/r.height-.5)*-6;if(!raf)raf=requestAnimationFrame(()=>{cx+=(tx-cx)*.16;cy+=(ty-cy)*.16;gsap.set(productStage,{rotationY:cx,rotationX:cy});gsap.set(frontLayer,{x:cx*1.3,y:cy*1.3});gsap.set(midLayer,{x:cx*.55,y:cy*.55});raf=0})});frame.addEventListener('pointerleave',()=>{gsap.to(productStage,{rotationY:0,rotationX:0,duration:.8,ease:'power3.out'});gsap.to(frontLayer,{x:0,y:0,duration:.8,ease:'power3.out'});gsap.to(midLayer,{x:0,y:0,duration:.8,ease:'power3.out'})})}
  if(!reduced&&!touch){gsap.to('.ambient-glow',{scale:1.04,opacity:.88,duration:4,repeat:-1,yoyo:true,ease:'sine.inOut'});gsap.to('.hero-orbit',{rotation:360,duration:36,repeat:-1,ease:'none'})}

  // Lightweight reveal system for non-cinematic sections; avoids adding scroll-linked work to the main cake scene.
  const revealTargets=$$('.journey-steps article,.experience-points article,.index-group,.addon-row,.contact-line');
  if(!reduced && 'IntersectionObserver' in window){
    revealTargets.forEach(el=>el.classList.add('reveal-ready'));
    const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-revealed');revealObserver.unobserve(entry.target)}
    }),{threshold:.12,rootMargin:'0px 0px -8% 0px'});
    revealTargets.forEach(el=>revealObserver.observe(el));
  }

  window.addEventListener('load',()=>ScrollTrigger.refresh());let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>ScrollTrigger.refresh(),300)});
})();
