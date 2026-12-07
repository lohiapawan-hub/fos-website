(function(){
'use strict';
/* Settings: fill before going live. CONTACT.whatsapp = digits with country code, no plus. FORM_ENDPOINT = Formspree or similar. */
var CONTACT={whatsapp:'919330026776',email:'lohiapawan@gmail.com'};
var FORM_ENDPOINT='https://formsubmit.co/ajax/lohiapawan@gmail.com';
function contactBits(){var b=[];if(CONTACT.whatsapp)b.push('WhatsApp: +'+CONTACT.whatsapp);if(CONTACT.email)b.push('Email: '+CONTACT.email);return b.join('   ·   ');}
async function send(kind,rec){rec=Object.assign({_subject:kind==='founders'?'FOS: Founders List sign-up':'FOS enquiry: '+(rec.name||''),_template:'table',_captcha:'false',kind:kind,submittedAt:new Date().toISOString()},rec);if(!FORM_ENDPOINT)return false;try{var r=await fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(rec)});if(!r.ok)return false;var j=await r.json().catch(function(){return {};});return j.success===true||j.success==='true';}catch(e){return false;}}
document.querySelectorAll('[data-mail]').forEach(function(a){if(!CONTACT.email){a.hidden=true;return;}a.href='mailto:'+CONTACT.email+'?subject='+encodeURIComponent('FOS enquiry');});
document.querySelectorAll('[data-wa]').forEach(function(a){if(!CONTACT.whatsapp){a.hidden=true;return;}a.href='https://wa.me/'+CONTACT.whatsapp+'?text='+encodeURIComponent(a.getAttribute('data-wa'));});
/* Analytics events */
function track(name,params){try{if(typeof gtag==='function')gtag('event',name,params||{});}catch(e){}}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'';
if(h.indexOf('forms.gle')>-1||h.indexOf('docs.google.com/forms')>-1)track('register_click',{link_text:(a.innerText||'').trim().slice(0,60),page:location.pathname});
else if(h.indexOf('wa.me')>-1)track('whatsapp_click',{page:location.pathname});
else if(h.indexOf('youtube.com')>-1)track('youtube_click',{page:location.pathname});});
document.querySelectorAll('video').forEach(function(v){var started=false;v.addEventListener('play',function(){if(!started){started=true;track('video_play',{video:'fos_explainer',page:location.pathname});}});v.addEventListener('ended',function(){track('video_complete',{video:'fos_explainer'});});});
var ff=document.getElementById('founders-form');
if(ff){var fmsg=document.getElementById('founders-msg'),fe=document.getElementById('f-list-email');
ff.addEventListener('submit',async function(ev){ev.preventDefault();var em=fe.value.trim();fmsg.className='formmsg';
if(!em){fmsg.textContent='An email address is needed.';fmsg.classList.add('err');fe.focus();return;}
if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){fmsg.textContent='That address does not look right. Please check it.';fmsg.classList.add('err');fe.focus();return;}
var ok=await send('founders',{email:em});
if(ok){track('founders_list_signup');ff.hidden=true;fmsg.textContent='Thank you. You are on the list.';fmsg.classList.add('ok');}
else{var c=contactBits();fmsg.textContent=c?'This page could not save your address. Please send it to us directly. '+c:'The list opens shortly. Please check back soon.';fmsg.classList.add('err');}});}
var form=document.getElementById('apply-form');if(!form)return;
var err=document.getElementById('f-err'),done=document.getElementById('done'),submit=document.getElementById('f-submit');
function val(id){var el=document.getElementById(id);return el?el.value.trim():'';}
function asText(a){return['FOS enquiry','Name: '+a.name,'Company: '+a.company,'Mobile: '+a.phone,'Email: '+a.email,a.city?'City: '+a.city:'',a.turnover?'Turnover: '+a.turnover:'','Would like to begin with: '+a.interest,a.goal?'What I would like to change: '+a.goal:''].filter(Boolean).join('\n');}
document.getElementById('copy-btn').addEventListener('click',function(){var pre=document.getElementById('app-text'),btn=this;function sel(){var r=document.createRange();r.selectNodeContents(pre);var s=window.getSelection();s.removeAllRanges();s.addRange(r);btn.textContent='Text selected. Copy it now';}try{navigator.clipboard.writeText(pre.textContent).then(function(){btn.textContent='Copied';},sel);}catch(e){sel();}});
form.addEventListener('submit',async function(ev){ev.preventDefault();err.hidden=true;
var a={name:val('f-name'),company:val('f-company'),phone:val('f-phone'),email:val('f-email'),city:val('f-city'),turnover:val('f-turnover'),interest:val('f-interest'),goal:val('f-goal')};
if(!a.name||!a.company||!a.phone||!a.email){err.textContent='Please fill in your name, company, mobile and email.';err.hidden=false;return;}
if(!/^\S+@\S+\.\S+$/.test(a.email)){err.textContent='Please check the email address.';err.hidden=false;return;}
if(a.phone.replace(/\D/g,'').length<10){err.textContent='Please enter a mobile number with at least 10 digits.';err.hidden=false;return;}
submit.disabled=true;submit.textContent='Sending…';
var ok=await send('application',a);track('generate_lead',{form:'meaningful_conversation'});form.hidden=true;done.hidden=false;
if(!ok){var text=asText(a);document.getElementById('app-text').textContent=text;document.getElementById('done-msg').textContent='Your note is ready. One more step sends it.';document.getElementById('copy-block').hidden=false;var wa=document.getElementById('wa-btn');if(CONTACT.whatsapp){wa.href='https://wa.me/'+CONTACT.whatsapp+'?text='+encodeURIComponent(text);wa.hidden=false;}var mb=document.getElementById('mail-btn');if(mb&&CONTACT.email){mb.href='mailto:'+CONTACT.email+'?subject='+encodeURIComponent('FOS enquiry')+'&body='+encodeURIComponent(text);mb.hidden=false;}var line=document.getElementById('contact-line'),c=contactBits();if(c){line.textContent=c;line.hidden=false;}}
var h=done.querySelector('h3');h.setAttribute('tabindex','-1');h.focus();});
})();
