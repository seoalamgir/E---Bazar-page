const P=[["Big Potato", 14.99, 1], ["Chinese Cabbage", 14.99, 1], ["Ladies Finger", 14.99, 0], ["Eggplant", 14.99, 1], ["Cauliflower", 14.99, 1], ["Green Apple", 14.99, 1], ["Green Capsicum", 14.99, 1], ["Green Chili", 14.99, 1], ["Cucumber", 14.99, 1], ["Lettuce", 14.99, 1], ["Okra", 14.99, 1], ["Red Capsicum", 14.99, 1], ["Red Chili", 14.99, 1], ["Red Tomato", 14.99, 1], ["Fresh Mango", 14.99, 1]];
[18,24,14.99,22,16,14,14.99,12,19,11,13,32,15,17,29].forEach((v,i)=>P[i][1]=v);
const get=(k,d)=>{try{return JSON.parse(localStorage[k])}catch{return d}};
let C=get('cart',{}),W=get('wish',[]);
const $=s=>document.querySelector(s),money=n=>'$'+n.toFixed(2),img=i=>`<img src="img/p${i}.jpg" alt="${P[i][0]}">`;
const total=()=>Object.entries(C).reduce((t,[i,q])=>t+P[i][1]*q,0);
const card=i=>`<div class="card"><button class="link heart" aria-label="Wishlist" onclick="wish(${i})">${W.includes(i)?'❤️':'♡'}</button>${img(i)}<div class="row"><div>${P[i][0]}<br><b>${money(P[i][1])}</b></div>${P[i][2]?`<button class="round" aria-label="Add to cart" onclick="add(${i},1)">🛍</button>`:'<small>Out of stock</small>'}</div></div>`;
function add(i,n){C[i]=(C[i]||0)+n;if(C[i]<1)delete C[i];draw();if(n>0&&!$('#cart'))drawer(1)}
function del(i){delete C[i];draw()}
function wish(i){W=W.includes(i)?W.filter(x=>x!=i):[...W,i];draw()}
function drawer(on){['#drawer','#shade'].forEach(s=>$(s)?.classList.toggle('open',!!on))}
const line=(i,q)=>`<div class="row">${img(i)}<div class="name">${P[i][0]}<br>${money(P[i][1])}</div><div><button class="round" onclick="add(${i},-1)">−</button> ${q} <button class="round" onclick="add(${i},1)">+</button></div><b>${money(P[i][1]*q)}</b><button class="link" aria-label="Remove" onclick="del(${i})">✕</button></div>`;
function draw(){
 localStorage.cart=JSON.stringify(C);localStorage.wish=JSON.stringify(W);
 const items=Object.entries(C),list=items.map(([i,q])=>line(+i,q)).join('')||'<p>Your cart is empty. <a href="shop.html">Go to shop</a></p>';
 const set=(s,h)=>{const e=$(s);if(e)e.innerHTML=h};
 set('#cn',items.length);set('#ct',money(total()));set('#wn',W.length);set('#cart',list);
 set('#drawer',`<div class="row"><h3>Shopping Cart (${items.length})</h3><button class="link" onclick="drawer(0)">✕</button></div>${list}<div class="row"><span>${items.length} Product</span><b>${money(total())}</b></div><a class="btn full" href="checkout.html">Checkout</a><a class="btn full light" href="cart.html">Go To Cart</a>`);
 document.querySelectorAll('.sum').forEach(e=>e.innerHTML=`<div class="row">Subtotal <b>${money(total())}</b></div><div class="row">Shipping <b>Free</b></div><div class="row">Total <b>${money(total())}</b></div>`);
 set('#lines',items.map(([i,q])=>`<div class="row">${img(i)}<span class="name">${P[i][0]} x${q}</span><b>${money(P[i][1]*q)}</b></div>`).join(''));
 set('#wish',W.map(i=>`<div class="row">${img(i)}<div class="name">${P[i][0]}</div><b>${money(P[i][1])}</b><span class="tag">${P[i][2]?'In Stock':'Out of Stock'}</span><button class="btn" ${P[i][2]?'':'disabled'} onclick="add(${i},1)">Add to Cart</button><button class="link" onclick="wish(${i})">✕</button></div>`).join('')||'<p>No items yet. Tap ♡ on a product.</p>');
 document.querySelectorAll('[data-list]').forEach(e=>e.innerHTML=e.dataset.list.split(',').map(i=>card(+i)).join(''));
 if($('#shop'))shop();
}
function shop(){const max=+($('#max').value),t=($('#q').value||'').toLowerCase(),o=+$('#sort').value;$('#mv').textContent=max;
 let a=[...P.keys()].filter(i=>P[i][1]<=max&&P[i][0].toLowerCase().includes(t)&&(!$('#stock').checked||P[i][2]));
 if(o)a.sort((x,y)=>(P[x][1]-P[y][1])*o);$('#shop').innerHTML=a.map(card).join('')||'<p>No products found.</p>'}
['#max','#sort','#stock','#q'].forEach(s=>$(s)?.addEventListener('input',()=>{if($('#shop'))shop()}));
$('#q')?.addEventListener('keydown',e=>{if(e.key=='Enter'&&!$('#shop'))location.href='shop.html?q='+encodeURIComponent(e.target.value)});
if($('#q'))$('#q').value=new URLSearchParams(location.search).get('q')||'';
$('#order')?.addEventListener('submit',e=>{e.preventDefault();if(!total())return alert('Your cart is empty');alert('Demo order placed');C={};e.target.reset();draw()});
if($('#admin'))$('#admin').innerHTML='<tr><th>Image</th><th>Name</th><th>Price</th><th>Stock</th></tr>'+P.map((p,i)=>`<tr><td><img width="44" src="img/p${i}.jpg" alt=""></td><td>${p[0]}</td><td>${money(p[1])}</td><td>${p[2]?'In stock':'Out'}</td></tr>`).join('');
draw();
