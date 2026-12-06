const money=n=>'₹'+Number(n).toLocaleString('en-IN');
const cartGet=()=>JSON.parse(localStorage.getItem('eclipseCart')||'[]');
const cartSave=c=>{localStorage.setItem('eclipseCart',JSON.stringify(c));cartCount()};
function cartCount(){document.querySelectorAll('.cart-count').forEach(e=>e.textContent=cartGet().reduce((s,x)=>s+x.qty,0))}
function toast(t){let e=document.getElementById('toast');if(e){e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),2100)}}
function add(id,size){let p=PRODUCTS.find(x=>x.id===id),c=cartGet(),i=c.find(x=>x.id===id&&x.size===size);if(i)i.qty++;else c.push({id,size,qty:1});cartSave(c);toast(p.name+' added to your bag')}
function card(p){return `<article class="product-card"><a class="product-image" href="product.html?id=${p.id}"><img src="${p.image}" alt="${p.name}"><span class="product-tag">${p.tag}</span></a><a class="quick-add" href="product.html?id=${p.id}">Choose size & view ↗</a><div class="product-meta"><a href="product.html?id=${p.id}">${p.name}</a><span>${money(p.price)}</span></div><div class="product-sub">${p.category.toUpperCase()} / ECLIPSE FASHION</div></article>`}
function render(id,arr){let e=document.getElementById(id);if(e)e.innerHTML=arr.map(card).join('')}
function shop(){
 let g=document.getElementById('shopProducts');if(!g)return;
 let cat=new URLSearchParams(location.search).get('category')||'all',sort=document.getElementById('sortProducts');
 function draw(){
  let a=PRODUCTS.filter(p=>cat==='all'||p.category===cat);
  if(sort.value==='low')a.sort((x,y)=>x.price-y.price);
  if(sort.value==='high')a.sort((x,y)=>y.price-x.price);
  render('shopProducts',a);
  let count=document.getElementById('productCount');if(count)count.textContent=a.length+' pieces';
  document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('active',b.dataset.filter===cat));
  let empty=document.getElementById('categoryEmpty');
  if(!a.length && cat==='tees'){
    if(!empty){empty=document.createElement('div');empty.id='categoryEmpty';empty.className='category-empty';g.parentNode.appendChild(empty)}
    empty.innerHTML='<span>COLLECTION 02</span><h2>OVERSIZED TEES<br><em>COMING SOON.</em></h2><p>We are preparing this collection. Check back soon.</p>';
  }else if(empty)empty.remove();
 }
 document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{cat=b.dataset.filter;draw()});
 sort.onchange=draw;draw();
}
function product(){
 let root=document.getElementById('productDetail');if(!root)return;
 let id=new URLSearchParams(location.search).get('id');
 let p=PRODUCTS.find(x=>x.id===id);
 if(!p){root.innerHTML='<div class="product-not-found"><h1>PRODUCT NOT FOUND</h1><a class="button dark" href="shop.html">Back to shop ↗</a></div>';return}
 let imgs=p.images||[p.image];
 root.innerHTML=`<div class="detail-gallery"><div class="detail-image"><img id="mainProductImage" src="${imgs[0]}" alt="${p.name}"></div>${imgs.length>1?`<div class="detail-thumbs">${imgs.map((im,i)=>`<button class="detail-thumb ${i===0?'selected':''}" data-image="${im}" aria-label="View product image ${i+1}"><img src="${im}" alt="${p.name} view ${i+1}"></button>`).join('')}</div>`:''}</div><div class="detail-copy"><p class="eyebrow">${p.tag} / ECLIPSE FASHION</p><h1>${p.name}</h1><div class="detail-price">${money(p.price)}</div><p class="detail-description">${p.description}</p><label>SELECT SIZE</label><div class="size-options">${p.sizes.map((s,i)=>`<button class="size-option ${i===1?'selected':''}" data-size="${s}">${s}</button>`).join('')}</div><button class="button dark add-cart" id="addDetail">Add to bag ↗</button><div class="detail-notes">Dispatch typically within 3 business days<br>Delivery may take up to 6 additional days<br>COD may carry an additional ₹150 charge<br>See the returns policy before ordering</div></div>`;
 let size='M';
 root.querySelectorAll('[data-size]').forEach(b=>b.onclick=()=>{size=b.dataset.size;root.querySelectorAll('[data-size]').forEach(x=>x.classList.toggle('selected',x===b))});
 root.querySelectorAll('[data-image]').forEach(b=>b.onclick=()=>{document.getElementById('mainProductImage').src=b.dataset.image;root.querySelectorAll('[data-image]').forEach(x=>x.classList.toggle('selected',x===b))});
 document.getElementById('addDetail').onclick=()=>add(p.id,size);
}
function cart(){
 let root=document.getElementById('cartContents');if(!root)return;
 function draw(){
  let c=cartGet(),total=0;
  if(!c.length){root.innerHTML='<p class="empty-cart">Your bag is waiting for its first lap.</p><a class="button dark" href="shop.html">Explore the shop ↗</a>';return}
  root.innerHTML=c.map(i=>{let p=PRODUCTS.find(x=>x.id===i.id);if(!p)return'';total+=p.price*i.qty;return `<div class="cart-row"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><p>SIZE ${i.size} · ${money(p.price)}</p></div><div class="qty-control"><button data-qty="${p.id}|${i.size}|-1">−</button>${i.qty}<button data-qty="${p.id}|${i.size}|1">+</button></div><button class="remove-item" data-remove="${p.id}|${i.size}">×</button></div>`}).join('')+`<div class="cart-total"><div><span>Subtotal</span><b>${money(total)}</b></div><div><span>Shipping</span><span>Confirmed by email</span></div><a class="button dark" href="checkout.html">Continue to checkout ↗</a></div>`;
 }
 draw();
 root.onclick=e=>{let q=e.target.closest('[data-qty]'),r=e.target.closest('[data-remove]'),c=cartGet();if(q){let [id,size,d]=q.dataset.qty.split('|'),i=c.find(x=>x.id===id&&x.size===size);if(i)i.qty+=+d;c=c.filter(x=>x.qty>0);cartSave(c);draw()}if(r){let [id,size]=r.dataset.remove.split('|');cartSave(c.filter(x=>!(x.id===id&&x.size===size)));draw()}};
}
function search(){
 let d=document.getElementById('searchDrawer');if(!d)return;
 document.querySelectorAll('.search-toggle').forEach(b=>b.onclick=()=>d.classList.add('open'));
 d.querySelector('.search-close').onclick=()=>d.classList.remove('open');
 document.getElementById('siteSearch').oninput=e=>{let q=e.target.value.toLowerCase();document.getElementById('searchResults').innerHTML=PRODUCTS.filter(p=>(p.name+' '+p.category).toLowerCase().includes(q)).map(p=>`<a class="search-result" href="product.html?id=${p.id}">${p.name} — ${money(p.price)}</a>`).join('')};
}
function interactions(){
 let nav=document.querySelector('.main-nav'),toggle=document.querySelector('.menu-toggle');if(toggle&&nav)toggle.onclick=()=>nav.classList.toggle('open');
 let grid=document.getElementById('hoverGrid');if(grid){let panels=[...grid.querySelectorAll('.grid-panel')];panels.forEach(p=>p.addEventListener('mouseenter',()=>panels.forEach(x=>x.classList.toggle('muted',x!==p))))}
 let form=document.getElementById('contactForm');if(form)form.onsubmit=e=>{e.preventDefault();let d=new FormData(form),body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\n\n${d.get('message')}`);location.href=`mailto:fashion.eclipse.co@gmail.com?subject=${encodeURIComponent(d.get('subject'))}&body=${body}`}
}
function checkoutPage(){
 const root=document.getElementById("checkoutContents");if(!root)return;
 const items=cartGet();if(!items.length){root.innerHTML='<p class="empty-cart">Your bag is empty.</p><a class="button dark" href="shop.html">Explore the shop ↗</a>';return}
 const lines=items.map(item=>{const p=PRODUCTS.find(x=>x.id===item.id);return p?{p,item}:null}).filter(Boolean);
 const total=lines.reduce((sum,x)=>sum+x.p.price*x.item.qty,0);
 const summary=["ECLIPSE FASHION — ORDER ENQUIRY","",...lines.map(({p,item})=>`${p.name} | Size: ${item.size} | Qty: ${item.qty} | ${money(p.price*item.qty)}`),"",`Subtotal: ${money(total)}`,"","Please confirm availability, shipping charges and payment/COD options."].join("\n");
 root.innerHTML=`<div class="checkout-summary"><p class="eyebrow">YOUR ORDER / REVIEW</p>${lines.map(({p,item})=>`<div class="checkout-line"><img src="${p.image}" alt="${p.name}"><div><strong>${p.name}</strong><small>SIZE ${item.size} · QTY ${item.qty}</small></div><b>${money(p.price*item.qty)}</b></div>`).join("")}<div class="checkout-total"><span>Subtotal</span><strong>${money(total)}</strong></div><p class="checkout-disclaimer">Shipping and final payment details will be confirmed directly by Eclipse Fashion.</p></div><div class="checkout-choice"><p class="eyebrow">ORDER DIRECTLY WITH ECLIPSE</p><h2>MAKE IT<br><em>OFFICIAL.</em></h2><p>Your selected products, sizes and quantities will be included in a pre-filled email.</p><button class="button dark checkout-action" id="emailOrder">Place order by email ↗</button><small class="checkout-help">Your email app will open with the order summary addressed to fashion.eclipse.co@gmail.com. Press Send to submit your order enquiry.</small></div>`;
 document.getElementById("emailOrder").addEventListener("click",()=>{const subject=encodeURIComponent("Eclipse Fashion — Order Enquiry");location.href=`mailto:fashion.eclipse.co@gmail.com?subject=${subject}&body=${encodeURIComponent(summary)}`});
}
function initEclipseMotion(){
 const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches,fine=window.matchMedia("(pointer:fine)").matches,body=document.body,cursor=document.querySelector(".cursor-follower");
 if(cursor&&fine&&!reduce){
  const move=e=>{cursor.style.left=e.clientX+"px";cursor.style.top=e.clientY+"px";cursor.style.visibility="visible";body.classList.add("custom-cursor-ready")};
  window.addEventListener("pointermove",move,{passive:true});
  document.addEventListener("pointerover",e=>{const t=e.target.closest("a,button,[data-cursor-label],.grid-panel");if(!t)return;cursor.classList.add("is-active");let s=cursor.querySelector("span");if(s)s.textContent=t.dataset.cursorLabel||(t.matches("button")?"CLICK":"OPEN")});
  document.addEventListener("pointerout",e=>{if(e.relatedTarget===null){body.classList.remove("custom-cursor-ready");cursor.classList.remove("is-active")}else if(e.target.closest("a,button,[data-cursor-label],.grid-panel")&&!e.relatedTarget.closest?.("a,button,[data-cursor-label],.grid-panel"))cursor.classList.remove("is-active")});
  window.addEventListener("pointerleave",()=>{body.classList.remove("custom-cursor-ready");cursor.classList.remove("is-active")});
 }
 const collage=document.querySelector(".collage-hero");
 if(collage&&fine&&!reduce){
  let raf=0,xp=0,yp=0;
  collage.addEventListener("pointermove",e=>{let r=collage.getBoundingClientRect();xp=(e.clientX-r.left)/r.width-.5;yp=(e.clientY-r.top)/r.height-.5;if(raf)return;raf=requestAnimationFrame(()=>{collage.querySelectorAll(".collage-card").forEach(c=>{let d=Number(c.dataset.depth||12);c.style.setProperty("--move-x",`${xp*d}px`);c.style.setProperty("--move-y",`${yp*d}px`);c.style.setProperty("--lift",c.matches(":hover")?"18px":"0px")});raf=0})});
  collage.querySelectorAll(".collage-card").forEach(c=>{c.addEventListener("pointerenter",()=>c.classList.add("is-hovered"));c.addEventListener("pointerleave",()=>c.classList.remove("is-hovered"))});
  collage.addEventListener("pointerleave",()=>collage.querySelectorAll(".collage-card").forEach(c=>{c.style.setProperty("--move-x","0px");c.style.setProperty("--move-y","0px");c.style.setProperty("--lift","0px")}));
 }
 document.querySelectorAll(".grid-panel").forEach(p=>{p.addEventListener("pointermove",e=>{if(!fine||reduce)return;let r=p.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;p.style.setProperty("--mx",`${x*25}px`);p.style.setProperty("--my",`${y*25}px`);p.style.setProperty("--tilt-y",`${x*2.5}deg`)});p.addEventListener("pointerleave",()=>{p.style.setProperty("--mx","0px");p.style.setProperty("--my","0px");p.style.setProperty("--tilt-y","0deg")})});
 const splitTargets=document.querySelectorAll(".collage-title h1,.section-heading h2,.editorial h2,.manifesto h2");
 splitTargets.forEach(el=>{if(el.dataset.splitDone)return;el.dataset.splitDone="1";let w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];while(w.nextNode())nodes.push(w.currentNode);let i=0;nodes.forEach(n=>{let f=document.createDocumentFragment();n.nodeValue.split(/(\s+)/).forEach(part=>{if(!part)return;if(/^\s+$/.test(part)){f.appendChild(document.createTextNode(part));return}let s=document.createElement("span");s.className="reveal-word";s.textContent=part;s.style.setProperty("--delay",`${i++*75}ms`);f.appendChild(s)});n.parentNode.replaceChild(f,n)})});
 const reveal=document.querySelectorAll("[data-scroll-reveal],.collage-title,.collage-kicker,.collage-footer,.collage-card");
 if(!reduce&&"IntersectionObserver"in window){let io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("is-revealed");e.target.querySelectorAll(".reveal-word").forEach(w=>w.classList.add("is-in"));io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -6% 0px"});reveal.forEach(e=>io.observe(e))}else reveal.forEach(e=>e.classList.add("is-revealed"));
 let progress=document.querySelector(".scroll-progress"),ticking=false;function update(){let max=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.width=(max>0?scrollY/max*100:0)+"%";document.querySelector(".site-header")?.classList.toggle("is-scrolled",scrollY>24);ticking=false}window.addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(update);ticking=true}},{passive:true});update();
 document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{let t=document.querySelector(a.getAttribute("href"));if(t){e.preventDefault();t.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"})}}));
}
document.addEventListener("DOMContentLoaded",()=>{cartCount();render('featuredProducts',PRODUCTS.slice(0,4));shop();product();cart();search();interactions();checkoutPage();initEclipseMotion()});
