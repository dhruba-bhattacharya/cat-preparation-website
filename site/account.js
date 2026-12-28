// Settings dialog, account login (Supabase) and progress sync.
{
const A=window.APP,X=window.SITE||{},$=s=>document.querySelector(s),dlg=$('#dlg'),body=$('#db');
const LOGIN=!!(X.supabaseUrl&&X.supabaseKey&&window.supabase);
let sb=null,user=null,timer=0,dirty=false,busy=null,cloud=null,opener=null;
$('#dx').innerHTML=A.ic('x');
const CONTACT=X.contactEmail?`<a href="mailto:${A.esc(X.contactEmail)}">${A.esc(X.contactEmail)}</a>`:'';
$('#flinks').innerHTML=[LOGIN||document.querySelector('meta[name=public]')?'<a href="privacy.html">Privacy</a>':'',CONTACT].filter(Boolean).join(' &nbsp; ');
/* ---------- dialog ---------- */
const open=(t,h)=>{if(!dlg.open)opener=document.activeElement;$('#dt').textContent=t;body.innerHTML=h;if(!dlg.open)dlg.showModal();const f=body.querySelector('input,textarea');if(f)f.focus()};
const close=()=>dlg.close();$('#dx').onclick=close;dlg.onclose=()=>{body.innerHTML='';if(opener&&opener.isConnected)opener.focus()};
dlg.onclick=e=>{if(e.target==dlg)close()};
const say=(t,bad)=>{let m=body.querySelector('.msg');if(!m){m=document.createElement('p');m.className='msg';m.setAttribute('role','status');(body.querySelector('form')||body).append(m)}m.classList.toggle('bad',!!bad);m.textContent=t};
const on=(s,f)=>{const e=body.querySelector(s);if(e)e.onclick=f};
const themeRow=()=>`<h3>Appearance</h3><div class="seg" id="tm">${[['auto','Match device'],['light','Light'],['dark','Dark']].map(x=>`<button type="button" data-m="${x[0]}" aria-pressed="${THEME.get()==x[0]}">${x[1]}</button>`).join('')}</div>`;
const bindTheme=()=>body.querySelectorAll('#tm button').forEach(b=>b.onclick=()=>{THEME.set(b.dataset.m);body.querySelectorAll('#tm button').forEach(c=>c.setAttribute('aria-pressed',c==b))});
const resetRow='<hr><h3>Progress</h3><div id="rz"><button type="button" id="rs">Reset all progress</button></div>';
const bindReset=()=>on('#rs',()=>{$('#rz').innerHTML='<p>This clears every answer, saved question and lesson position. It cannot be undone.</p><div class="ctl2"><button type="button" class="go" id="ry">Clear everything</button><button type="button" id="rn">Keep it</button></div>';on('#ry',()=>{A.reset();$('#rz').innerHTML='<p>Your progress has been cleared.</p>'});on('#rn',()=>settings())});
function settings(){if(user)return account();open('Settings',themeRow()+resetRow);bindTheme();bindReset()}
/* ---------- errors in plain words ---------- */
const E={invalid_credentials:'That email and password do not match. Check both, or reset your password.',email_not_confirmed:'Open the link in the email we sent you first, then sign in.',user_already_exists:'There is already an account with this email. Sign in instead.',email_exists:'There is already an account with this email. Sign in instead.',weak_password:'Choose a longer or less common password.',over_email_send_rate_limit:'Too many emails were requested. Wait a few minutes and try again.',over_request_rate_limit:'Too many tries. Wait a few minutes and try again.',same_password:'That is already your password. Choose a new one.',email_address_not_authorized:'This site cannot send email yet. Please try again later.',email_address_invalid:'That email address does not look right.',signup_disabled:'New accounts are closed right now.'};
const why=e=>E[e&&e.code]||(e&&(e.status===0||/fetch|network/i.test(e.message||''))?'Could not connect. Check your internet and try again.':'Something went wrong. Please try again.');
/* ---------- sign in, sign up, reset ---------- */
const pw=(id,label,ac)=>`<label for="${id}">${label}</label><input class="fld" id="${id}" type="password" autocomplete="${ac}" required ${ac=='new-password'?'minlength="8"':''}>`;
const mail='<label for="em">Email</label><input class="fld" id="em" type="email" autocomplete="email" required>';
const google=()=>X.googleLogin?'<button type="button" class="wide" id="gg">Continue with Google</button><hr>':'';
const back=()=>location.origin+location.pathname;
const form=(f)=>{const F=body.querySelector('form');F.onsubmit=async e=>{e.preventDefault();const b=F.querySelector('.go'),t=b.textContent;b.disabled=true;b.textContent='One moment…';try{await f()}catch(x){say(why(x),true)}finally{if(b.isConnected){b.disabled=false;b.textContent=t}}}};
const val=id=>$('#'+id).value;
const bindGoogle=()=>on('#gg',async()=>{const{error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:back()}});if(error)say(why(error),true)});
function signIn(keep=''){open('Sign in',google()+`<form>${mail}${pw('p1','Password','current-password')}<button class="go">Sign in</button></form><div class="row" style="margin-top:12px"><button class="link" id="fg">Forgot password?</button><button class="link" id="nw">Create an account</button></div>`);$('#em').value=keep;bindGoogle();on('#fg',()=>forgot(val('em')));on('#nw',()=>signUp(val('em')));
 form(async()=>{const{error}=await sb.auth.signInWithPassword({email:val('em').trim(),password:val('p1')});if(error)throw error;close()})}
function signUp(keep=''){open('Create an account',`<p>Your progress so far comes with you.</p>${google()}<form>${mail}${pw('p1','Password, at least 8 characters','new-password')}<button class="go">Create account</button></form><p class="sm mut" style="margin:12px 0 0">We store your email and your study progress. See the <a href="privacy.html">privacy page</a>.</p><button class="link" id="si">I already have an account</button>`);$('#em').value=keep;bindGoogle();on('#si',()=>signIn(val('em')));
 form(async()=>{const email=val('em').trim(),{data,error}=await sb.auth.signUp({email,password:val('p1'),options:{emailRedirectTo:back()}});if(error)throw error;if(data.session)return close();
  open('Check your email',`<p>We sent a link to <b>${A.esc(email)}</b>. Open it to finish creating your account.</p><p class="mut sm">Nothing there after a few minutes? Look in spam. If you already have an account with this email, sign in instead.</p><button class="wide" id="si">Go to sign in</button>`);on('#si',()=>signIn(email))})}
function forgot(keep=''){open('Reset your password',`<p>Enter your email and we will send you a link.</p><form>${mail}<button class="go">Send the link</button></form><button class="link" id="si" style="margin-top:12px">Back to sign in</button>`);$('#em').value=keep;on('#si',()=>signIn(val('em')));
 form(async()=>{const{error}=await sb.auth.resetPasswordForEmail(val('em').trim(),{redirectTo:back()+'?reset=1'});if(error)throw error;say('If there is an account with that email, a link is on its way. Open it in this same browser.')})}
function newPw(){open('Choose a new password',`<form>${pw('p1','New password, at least 8 characters','new-password')}<button class="go">Save password</button></form>`);form(async()=>{const{error}=await sb.auth.updateUser({password:val('p1')});if(error)throw error;open('Password changed','<p>You are signed in with your new password.</p>')})}
/* ---------- account ---------- */
function account(){open('Your account',`<p>Signed in as <b>${A.esc(user.email||'')}</b></p><p class="sm mut" id="as">${$('#sync').textContent}</p><div class="ctl2"><button type="button" id="so">Sign out</button><button type="button" id="cp">Change password</button></div><hr>${themeRow()}${resetRow}<hr><h3>Delete account</h3><div id="dz"><button type="button" id="da">Delete my account</button></div>`);
 bindTheme();bindReset();on('#cp',newPw);on('#so',()=>out(false));
 on('#da',()=>{$('#dz').innerHTML='<p>This permanently deletes your account and all your progress. It cannot be undone.</p><div class="ctl2"><button type="button" class="go" id="dy">Delete permanently</button><button type="button" id="dn">Keep my account</button></div>';on('#dn',account);
  on('#dy',async e=>{e.target.disabled=true;clearTimeout(timer);dirty=false;const{error}=await sb.rpc('delete_account');if(error){e.target.disabled=false;return say(why(error),true)}user=null;cloud=null;await sb.auth.signOut({scope:'local'}).catch(()=>{});A.clear();A.setBook(null);button();open('Account deleted','<p>Your account and progress have been deleted.</p>')})})}
async function out(force){if(!force&&dirty){await push();if(dirty){say('Your latest answers are not saved online yet. Signing out now would lose them.',true);const b=$('#so');b.textContent='Sign out anyway';b.onclick=()=>out(true);return}}
 clearTimeout(timer);dirty=false;cloud=null;user=null;await sb.auth.signOut({scope:'local'}).catch(()=>{});A.clear();A.setBook(null);button();close()}
function button(){const b=$('#acct');if(!LOGIN){b.className='sq';b.innerHTML=A.ic('gear');b.setAttribute('aria-label','Settings');b.onclick=settings;return}
 if(user){b.className='sq av';b.textContent=(user.email||'?')[0];b.setAttribute('aria-label','Your account');b.onclick=account}else{b.className='';b.textContent='Sign in';b.removeAttribute('aria-label');b.onclick=()=>signIn()}
 A.nudge(!user,()=>signUp());if(!user)A.status('Progress is kept in this browser.')}
/* ---------- sync: cloud = {load, store} ---------- */
const OKMSG='Progress is saved to your account.';
function push(){if(!cloud)return Promise.resolve();if(busy)return busy.then(()=>dirty?push():0);clearTimeout(timer);const c=cloud;
 return busy=(async()=>{try{const r=await c.load();if(c!=cloud)return;A.merge(r);dirty=false;await c.store(A.data());if(c==cloud)A.status(OKMSG)}catch{if(c==cloud){dirty=true;A.status('Saved on this device. It will go to your account when the connection is back.');timer=setTimeout(push,30000)}}finally{busy=null}})()}
A.onSave(()=>{if(!cloud)return;dirty=true;A.status('Saving…');clearTimeout(timer);timer=setTimeout(push,1200)});
async function pull(){if(!cloud||busy)return;const c=cloud;try{const r=await c.load();if(c==cloud&&A.merge(r))return push();A.status(OKMSG)}catch{A.status('Could not reach your account. Progress is kept on this device for now.')}}
addEventListener('online',()=>dirty?push():pull());document.addEventListener('visibilitychange',()=>{if(document.hidden){if(dirty)push()}else if(!dirty)pull()});
function start(u){if(user&&user.id==u.id){user=u;return}
 // another person's answers on this browser never mix into this account
 if(A.uid()&&A.uid()!=u.id)A.clear();A.setUid(u.id);user=u;
 cloud={async load(){const{data,error}=await sb.from('progress').select('data').eq('user_id',u.id).maybeSingle();if(error)throw error;return data?data.data:null},async store(d){const{error}=await sb.from('progress').upsert({user_id:u.id,data:d});if(error)throw error}};
 button();pull();
 // the owner's textbook companion: the database returns it to the admin account only
 A.setBook(null);sb.from('private_content').select('body').eq('id','book').maybeSingle().then(({data})=>{if(user&&user.id==u.id&&data)A.setBook(data.body)},()=>{})}
if(LOGIN){
 const q=new URLSearchParams(location.search),err=q.get('error_code')||new URLSearchParams(location.hash.slice(1)).get('error_code'),reset=q.has('reset');
 sb=window.supabase.createClient(X.supabaseUrl,X.supabaseKey,{auth:{flowType:'pkce',detectSessionInUrl:true}});
 let asked=false;const ask=()=>{if(!asked){asked=true;newPw()}};
 // no Supabase calls inside this callback: the library holds a lock while it runs
 sb.auth.onAuthStateChange((ev,ses)=>setTimeout(()=>{if(ses)start(ses.user);else if(ev=='SIGNED_OUT'&&user){user=null;cloud=null;A.setBook(null);button()}if(ev=='PASSWORD_RECOVERY')ask()},0));
 sb.auth.getSession().then(({data})=>{if(err)open('That link did not work','<p>It may have expired or been used already. Ask for a new one from the sign-in box.</p>');else if(reset)setTimeout(()=>{if(data.session)ask();else open('That link did not work','<p>Reset links work once, in the browser where you asked for them. Please ask for a new one.</p>')},0);
  if(location.search)history.replaceState(null,'',location.pathname+(err?'':location.hash))});
 window.REPORT=(id,n)=>{if(!user){open('Report a problem','<p>Sign in first, so we can keep spam out.</p><button class="go wide" id="si">Sign in</button>');on('#si',()=>signIn());return}
  open('Report a problem',`<p>What is wrong with question ${n}?</p><form><label for="rt">Details</label><textarea class="fld" id="rt" rows="4" maxlength="1000" required></textarea><button class="go">Send report</button></form>`);
  form(async()=>{const{error}=await sb.from('reports').insert({question_id:id,message:val('rt').trim()});if(error)throw error;open('Thank you','<p>Your report has been sent.</p>')})};
 A.refresh();button();
}else{button();
 // Inside Claude there is no separate login: use the viewer's own private storage
 if(window.claude&&window.claude.use)(async()=>{try{const[db,u]=await Promise.all([claude.use('db'),claude.use('user')]);const id=db&&u&&await u.id();if(!id)return;const d=db.doc('data/users/'+id+'/lrdi');cloud={async load(){const s=await d.get();if(s.metadata&&s.metadata.fromCache)throw 0;return s.exists?s.data():null},store:x=>d.set(x)};pull()}catch{}})()}
}
