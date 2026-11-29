
const products=[{"id": "turmeric", "name": "Turmeric Powder", "hindi": "Haldi Powder", "desc": "Add a natural golden touch to your everyday cooking with Siloti Turmeric Powder. Carefully sourced and hygienically processed, it brings authentic flavour and vibrant colour to your favourite Indian dishes.", "sizes": [["100 g", 48, [4, 5, 6, 7]], ["200 g", 95, [11, 10, 8, 7]]], "report": true}, {"id": "coriander", "name": "Coriander Powder", "hindi": "Dhaniya Powder", "desc": "Bring warmth and earthy flavour to your kitchen with Siloti Coriander Powder. Made from carefully sourced coriander seeds and hygienically processed, it adds authentic taste and aroma to everyday Indian meals.", "sizes": [["100 g", 46, [46, 47]], ["200 g", 90, [43, 44, 45]]], "report": true}, {"id": "chilli", "name": "Red Chilli Powder", "hindi": "Lal Mirch Powder", "desc": "Siloti Red Chilli Powder brings vibrant colour, authentic flavour, and a delicious touch of heat to your everyday meals. Carefully sourced, hygienically processed, and packed with care, it is your everyday companion for flavourful Indian cooking.", "sizes": [["100 g", 67, [18, 19, 20]], ["200 g", 132, [23, 33, 21]]], "report": true}, {"id": "pepper", "name": "Black Pepper Powder", "hindi": "Kali Mirch Powder", "desc": "Add a bold, peppery kick to your favourite dishes with Siloti Black Pepper Powder. Carefully sourced and hygienically processed, it brings distinctive flavour and aromatic warmth to everyday cooking.", "sizes": [["100 g", 182, [40, 41, 42]]], "report": false}];let activeSlide=0;function slideTo(n){let slides=document.querySelectorAll('.slide'),dots=document.querySelectorAll('.dots button');activeSlide=n;slides.forEach((s,i)=>s.classList.toggle('active',i===n));dots.forEach((d,i)=>d.classList.toggle('active',i===n));}// Pause the homepage banner while hovered or pressed; resume when released or left.
let silotiBannerPaused=false;
const silotiBanner=document.querySelector('.banner');
if(silotiBanner){
  silotiBanner.addEventListener('mouseenter',()=>{silotiBannerPaused=true;});
  silotiBanner.addEventListener('mouseleave',()=>{silotiBannerPaused=false;});
  silotiBanner.addEventListener('pointerdown',()=>{silotiBannerPaused=true;});
  window.addEventListener('pointerup',()=>{silotiBannerPaused=!!silotiBanner.matches(':hover');});
  window.addEventListener('pointercancel',()=>{silotiBannerPaused=false;});
}
setInterval(()=>{if(!silotiBannerPaused)slideTo((activeSlide+1)%3);},3000);
function showHome(){document.getElementById('main').style.display='block';document.getElementById('product-detail').style.display='none';}
function openProduct(id){let p=products.find(x=>x.id===id);if(!p)return;document.getElementById('main').style.display='none';document.getElementById('product-detail').style.display='block';document.getElementById('detail-title').textContent=p.name;document.getElementById('detail-hindi').textContent=p.hindi;document.getElementById('detail-desc').textContent=p.desc;document.getElementById('detail-report').innerHTML=p.report?'<a class="report" target="_blank" href="assets/'+id+'_original_test_report.pdf">View test report (PDF) ↗</a>':'Test report not yet provided';let sizes=document.getElementById('size-buttons');sizes.innerHTML='';p.sizes.forEach((s,i)=>{let b=document.createElement('button');b.textContent=s[0];b.onclick=()=>selectSize(p,i);sizes.appendChild(b)});selectSize(p,0);initSilotiReview(id);window.scrollTo(0,0);}
function selectSize(p,n){let s=p.sizes[n];document.querySelectorAll('.sizes button').forEach((b,i)=>b.classList.toggle('active',i===n));document.getElementById('price').textContent='MRP ₹'+s[1]+' · '+s[0];let t=document.getElementById('thumbs');t.innerHTML='';s[2].forEach(i=>{let path=i===46?'assets/coriander_100_front_transparent.png':i===47?'assets/coriander_100_back_transparent.png':i===40?'assets/black_pepper_100_front_transparent.png':i===41?'assets/black_pepper_100_back_transparent.png':i===44?'assets/coriander_200_front_transparent.png':i===45?'assets/coriander_200_back_transparent.png':i>=40&&i<=45?'assets/user_supplied_'+i+'_no_white_frame.png':i===33?'assets/red_chilli_200g_back_transparent.png':([6,7,11,13,16,17,18,22,25,28].includes(i)?'assets/pack_':'assets/original_')+String(i).padStart(2,'0')+([6,7,11,13,16,17,18,22,25,28].includes(i)?'.png':'.jpg');let b=document.createElement('button');let img=document.createElement('img');img.src=path;img.alt='Original product image';b.appendChild(img);b.onclick=()=>document.getElementById('big-photo').src=path;t.appendChild(b)});t.querySelector('button').click();}
async function sendMail(e){
  e.preventDefault();
  const form=document.getElementById('siloti-enquiry-form');
  const btn=document.getElementById('siloti-enquiry-submit');
  const status=document.getElementById('siloti-enquiry-status');
  if(!form||!btn||!status)return;
  if(btn.disabled)return;
  const get=id=>document.getElementById(id).value.trim();
  const fields=new URLSearchParams({
    'form-name':'siloti-enquiries',
    'customer-name':get('name'),
    'customer-email':get('email'),
    'customer-phone':get('phone'),
    'enquiry-topic':get('topic'),
    'enquiry-message':get('message')
  });
  if(!fields.get('customer-name')||!fields.get('customer-email')||!fields.get('enquiry-message')){
    status.textContent='Please complete the required fields.';return;
  }
  const original=btn.textContent;
  btn.disabled=true;
  btn.textContent='Submitting…';
  status.textContent='Sending your enquiry…';
  try{
    const response=await fetch('/',{
      method:'POST',
      headers:{'Content-Type':'application/x-www-form-urlencoded'},
      body:fields.toString()
    });
    if(!response.ok)throw new Error('Enquiry submission failed');
    status.textContent='Thank you! Your enquiry has been submitted successfully. Our team will get back to you.';
    form.reset();
  }catch(error){
    status.textContent='Could not submit your enquiry. Please check your connection and try again, or email care@siloti.in.';
  }finally{
    btn.disabled=false;
    btn.textContent=original;
  }
}
window.addEventListener('hashchange',()=>{let hash=location.hash;if(hash==='#cart')showCart();else if(hash.startsWith('#product/'))openProduct(hash.split('/')[1]);else showHome()});if(location.hash.startsWith('#product/'))openProduct(location.hash.split('/')[1]);

let shoppingCart=[];
let currentProductId=null,currentSizeIndex=0;
function saveCart(){try{sessionStorage.setItem('siloti_cart',JSON.stringify(shoppingCart));}catch(e){}}
try{shoppingCart=JSON.parse(sessionStorage.getItem('siloti_cart')||'[]');}catch(e){shoppingCart=[];}
function cartQty(){return shoppingCart.reduce((n,i)=>n+i.qty,0);}
function updateCartCount(){document.querySelectorAll('.cart-count').forEach(el=>el.textContent=cartQty());}
function addToCart(){
  if(!currentProductId)return;
  const p=products.find(x=>x.id===currentProductId),s=p.sizes[currentSizeIndex];
  const key=p.id+'-'+currentSizeIndex;
  const found=shoppingCart.find(x=>x.key===key);
  const qty=Math.max(1,Math.min(99,parseInt(document.getElementById('product-quantity').value,10)||1));
  if(found)found.qty+=qty;
  else shoppingCart.push({key,id:p.id,name:p.name,size:s[0],price:s[1],qty:qty,image:s[2][0]});
  saveCart();updateCartCount();showCart();location.hash='cart';
}
function showCart(){
  document.getElementById('main').style.display='none';
  document.getElementById('product-detail').style.display='none';
  document.getElementById('cart-page').style.display='block';
  renderCart();window.scrollTo(0,0);
}
function cartAmount(){return shoppingCart.reduce((sum,i)=>sum+i.price*i.qty,0);}
function renderCart(){
 const target=document.getElementById('cart-items');
 target.replaceChildren();
 for(const item of shoppingCart){
   const line=document.createElement('div');line.className='cart-line';
   const img=document.createElement('img');
   img.src=item.image===46?'assets/coriander_100_front_transparent.png':item.image===47?'assets/coriander_100_back_transparent.png':item.image===40?'assets/black_pepper_100_front_transparent.png':item.image===41?'assets/black_pepper_100_back_transparent.png':item.image===44?'assets/coriander_200_front_transparent.png':item.image===45?'assets/coriander_200_back_transparent.png':item.image>=40&&item.image<=45?'assets/user_supplied_'+item.image+'_no_white_frame.png':item.id==='chilli'&&item.size==='200 g'?'assets/red_chilli_200g_back_transparent.png':'assets/original_'+String(item.image).padStart(2,'0')+'.jpg';
   img.alt=item.name;
   const info=document.createElement('div');
   const title=document.createElement('strong');title.textContent=item.name+' · '+item.size;
   const detail=document.createElement('span');detail.textContent='₹'+item.price+' × '+item.qty;
   const remove=document.createElement('button');remove.textContent='Remove';remove.onclick=()=>removeCartItem(item.key);
   info.append(title,detail,document.createElement('br'),remove);
   const cost=document.createElement('strong');cost.textContent='₹'+(item.price*item.qty);
   line.append(img,info,cost);target.append(line);
 }
 document.getElementById('cart-empty').style.display=shoppingCart.length?'none':'block';
 document.getElementById('cart-total').innerHTML=shoppingCart.length?'<div class="cart-cost-row"><span>Product cost</span><span>₹'+cartAmount()+'</span></div><div class="cart-cost-row"><span>Delivery cost</span><span>'+(cartAmount()>=499?'Free':'₹49')+'</span></div><div class="cart-cost-row cart-final-cost"><span>Final cost</span><span>₹'+(cartAmount()+(cartAmount()>=499?0:49))+'</span></div>':'';
 document.getElementById('shipping-status').textContent=shoppingCart.length?(cartAmount()>=499?'Free delivery applies to this order.':'Delivery charge ₹49. Add ₹'+(499-cartAmount())+' more to qualify for free delivery.'):'';
 updateCartCount();
}
function removeCartItem(key){shoppingCart=shoppingCart.filter(x=>x.key!==key);saveCart();renderCart();}
function submitPaymentInfo(e){
 e.preventDefault();
 if(!shoppingCart.length){alert('Please add products to your cart first.');return;}
 document.getElementById('siloti-upi-total').textContent='₹'+(cartAmount()+(cartAmount()>=499?0:49));
 document.getElementById('siloti-upi-dialog').hidden=false;
}
function closeSilotiPayment(){document.getElementById('siloti-upi-dialog').hidden=true;}
async function confirmSilotiPayment(){
 const dialogButton=document.getElementById('siloti-paid-button');
 if(dialogButton.disabled)return;
 await finalizeSilotiOrder();
}
async function finalizeSilotiOrder(){
 if(!shoppingCart.length){alert('Please add products to your cart first.');return;}
 const get=id=>document.getElementById(id).value.trim();
 const btn=document.getElementById('siloti-paid-button');
 const subtotal=cartAmount(),delivery=subtotal>=499?0:49,total=subtotal+delivery;
 const reference='SIL-'+Date.now().toString(36).toUpperCase();
 const orderLines=shoppingCart.map(i=>i.name+' ('+i.size+') x '+i.qty+' — ₹'+(i.price*i.qty));
 const summary=['Siloti order: '+reference,'Customer: '+get('buyer-name'),'Phone: '+get('buyer-phone'),'Email: '+get('buyer-email'),'Delivery address: '+get('buyer-address'),'','Products:',...orderLines,'','Product cost: ₹'+subtotal,'Delivery cost: '+(delivery?'₹'+delivery:'Free'),'Final cost: ₹'+total,'Payment: Customer reports paying by UPI QR; PAYMENT NOT VERIFIED. Please verify bank receipt before dispatch.'].join('\n');
 const fields={'form-name':'siloti-orders','order-reference':reference,'customer-name':get('buyer-name'),'customer-phone':get('buyer-phone'),'customer-email':get('buyer-email'),'delivery-address':get('buyer-address'),'order-details':orderLines.join('\n'),'product-cost':'INR '+subtotal,'delivery-cost':delivery?'INR '+delivery:'Free','final-cost':'INR '+total,'payment-status':'UPI payment not verified — check bank receipt before dispatch'};
 btn.disabled=true;const old=btn.textContent;btn.textContent='Submitting order…';
 try{
  const response=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(fields).toString()});
  if(!response.ok)throw Error('Order submission failed ('+response.status+').');
  // Netlify stores the submission. Email notifications must be enabled in Netlify dashboard.
  closeSilotiPayment();
  alert('Thank you for shopping with Siloti! Your order has been successfully placed. We have received your order details and will process your order shortly. WhatsApp will now open; please tap Send to notify Siloti.');
  shoppingCart=[];saveCart();renderCart();document.getElementById('payment-form').reset();
  window.location.href='https://wa.me/918810680691?text='+encodeURIComponent(summary);
 }catch(err){alert('Could not submit order. Please check your connection and try again. '+err.message);}
 finally{btn.disabled=false;btn.textContent=old;}
}

const previousOpenProduct=openProduct;
openProduct=function(id){currentProductId=id;currentSizeIndex=0;document.getElementById('cart-page').style.display='none';previousOpenProduct(id);};
const previousSelectSize=selectSize;
selectSize=function(p,n){currentProductId=p.id;currentSizeIndex=n;previousSelectSize(p,n);};
const previousShowHome=showHome;
showHome=function(){document.getElementById('cart-page').style.display='none';previousShowHome();};
const originalShowCartForBlog=showCart;
showCart=function(){document.getElementById('blog').style.display='none';originalShowCartForBlog();};
const originalOpenProductForBlog=openProduct;
openProduct=function(id){document.getElementById('blog').style.display='none';originalOpenProductForBlog(id);};
const originalShowHomeForBlog=showHome;
showHome=function(){document.getElementById('blog').style.display='none';originalShowHomeForBlog();};
function showBlog(){
 document.getElementById('main').style.display='none';
 document.getElementById('product-detail').style.display='none';
 document.getElementById('cart-page').style.display='none';
 document.getElementById('blog').style.display='block';
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',()=>{if(location.hash==='#cart')showCart();else if(location.hash==='#blog')showBlog();});
if(location.hash==='#cart')showCart();
if(location.hash==='#blog')showBlog();
updateCartCount();

function changeProductQty(delta){const el=document.getElementById('product-quantity');el.value=Math.max(1,Math.min(99,(parseInt(el.value,10)||1)+delta));}



function orderSpiceOnWhatsApp(event){
 event.preventDefault();
 const id=(location.hash.match(/^#product\/(turmeric|coriander|chilli|pepper)/)||[])[1];
 const product=typeof products!=='undefined'?products.find(p=>p.id===id):null;
 if(!product){alert('Please open a spice product first.');return false;}
 const active=document.querySelector('#size-buttons .active, #size-buttons .selected');
 const size=active?active.textContent.trim():document.querySelector('#size-buttons button')?.textContent.trim()||'Please confirm pack size';
 const quantity=Math.max(1,Math.min(99,parseInt(document.getElementById('product-quantity')?.value,10)||1));
 const msg='Hello Siloti, I would like to order '+product.name+' ('+size+'), quantity: '+quantity+'. Please confirm availability, total amount and delivery details.';
 window.open('https://wa.me/918810680691?text='+encodeURIComponent(msg),'_blank','noopener');
 return false;
}


// Mobile navigation: close after a link is selected, without affecting desktop navigation.
document.addEventListener('DOMContentLoaded', function () {
  const mobileNav = document.querySelector('.headinner .menu + nav');
  if (!mobileNav) return;
  mobileNav.addEventListener('click', function (event) {
    if (event.target.closest('a') && window.innerWidth <= 760) mobileNav.classList.remove('show');
  });
});

// Product search and customer review submission (isolated from checkout).
let silotiChosenRating=0;
function toggleSilotiSearch(){const panel=document.getElementById('siloti-search-panel');panel.hidden=!panel.hidden;if(!panel.hidden){const field=document.getElementById('siloti-search-input');field.focus();renderSilotiSearch(field.value);}}
function openSilotiSearch(){if(location.hash==='#cart'||location.hash==='#blog'||location.hash.startsWith('#product/'))showHome();const panel=document.getElementById('siloti-search-panel');panel.hidden=false;document.getElementById('siloti-search-input').focus();renderSilotiSearch(document.getElementById('siloti-search-input').value);window.scrollTo({top:0,behavior:'smooth'});}
function renderSilotiSearch(query){const box=document.getElementById('siloti-search-results');box.replaceChildren();const term=query.trim().toLowerCase();if(!term){box.textContent='Type a spice name to find products.';return;}const found=products.filter(p=>(p.name+' '+p.hindi+' '+p.desc).toLowerCase().includes(term));if(!found.length){box.textContent='No matching spices found.';return;}found.forEach(p=>{const a=document.createElement('a');a.href='#product/'+p.id;a.textContent=p.name+' — '+p.hindi;a.addEventListener('click',()=>{document.getElementById('siloti-search-panel').hidden=true;openProduct(p.id);});box.appendChild(a);});}
function chooseSilotiRating(n){silotiChosenRating=n;document.getElementById('siloti-review-rating').value=String(n);document.querySelectorAll('.siloti-star-picker button').forEach((b,i)=>{b.textContent=i<n?'★':'☆';b.setAttribute('aria-pressed',String(i<n));});}
function initSilotiReview(id){const form=document.getElementById('siloti-review-form');if(!form)return;form.reset();document.getElementById('siloti-review-product').value=id;document.getElementById('siloti-review-message').textContent='';chooseSilotiRating(0);}
async function submitSilotiReview(e){e.preventDefault();const form=document.getElementById('siloti-review-form'),status=document.getElementById('siloti-review-message'),btn=document.getElementById('siloti-review-submit');if(!silotiChosenRating){status.textContent='Please choose a star rating.';return;}const fields=new URLSearchParams({'form-name':'siloti-product-reviews','product':document.getElementById('siloti-review-product').value,'rating':String(silotiChosenRating),'reviewer-name':document.getElementById('siloti-review-name').value.trim(),'review':document.getElementById('siloti-review-text').value.trim()});if(!fields.get('reviewer-name')||!fields.get('review')){status.textContent='Please enter your name and review.';return;}btn.disabled=true;status.textContent='Submitting your review…';try{const response=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:fields.toString()});if(!response.ok)throw Error('Submission failed');status.textContent='Thank you! Your rating and review have been submitted.';form.reset();chooseSilotiRating(0);}catch(error){status.textContent='Review could not be submitted. Please try again.';}finally{btn.disabled=false;}}

// Logo navigation: always return to the home page, including from cart and blog.
function silotiLogoGoHome(){showHome();const cart=document.getElementById("cart-page");if(cart)cart.style.display="none";window.scrollTo(0,0);}
