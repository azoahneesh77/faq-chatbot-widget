// Simple FAQ bot: matches keywords from the shop's own answers. No server or API key needed.
// To use an AI model instead, replace answer() with a call to your own backend endpoint.
const FAQ = [
  {k:['hour','open','close','time'], a:'We are open Saturday to Thursday, 8 AM to 8 PM.'},
  {k:['deliver','delivery','ship'], a:'We deliver within Benghazi. Orders over 50 LYD ship free.'},
  {k:['price','cost','how much','cake'], a:'Birthday cakes start at 60 LYD. Want to place an order?'},
  {k:['order','book'], a:'You can order by message on Instagram or call the shop.'}
];
const FALLBACK = "I'm not sure about that. Please message the shop and the owner will reply.";
function answer(text){
  const t = text.toLowerCase();
  const hit = FAQ.find(f => f.k.some(w => t.includes(w)));
  return hit ? hit.a : FALLBACK;
}
const $ = id => document.getElementById(id);
const log = $('log');
function add(who, text){
  const d = document.createElement('div');
  d.className = 'm ' + who; d.textContent = text; log.appendChild(d);
  log.scrollTop = log.scrollHeight;
}
$('open').onclick = () => { $('chat').hidden = false; $('open').hidden = true;
  if(!log.children.length) add('bot','Hi! Ask me about opening hours, delivery or prices.'); };
$('close').onclick = () => { $('chat').hidden = true; $('open').hidden = false; };
$('form').onsubmit = e => { e.preventDefault(); const v = $('q').value.trim(); if(!v) return;
  add('user', v); $('q').value=''; setTimeout(()=>add('bot', answer(v)), 400); };
