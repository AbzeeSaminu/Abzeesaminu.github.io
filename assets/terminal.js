(()=>{
const term=document.getElementById('term');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const PS=()=>`<span class="p">${ME.user}@${ME.host}<span class="d">:</span><em>~</em>$ </span>`;
const line=h=>{const d=document.createElement('div');d.className='ln';d.innerHTML=h;term.appendChild(d);term.scrollTop=term.scrollHeight;return d};
const out=async(ls,t=50)=>{for(const l of ls){line(l);await sleep(t)}};
async function typed(cmd){
  const d=line(PS()),s=document.createElement('span'),c=document.createElement('span');
  c.className='cur';d.append(s,c);
  for(const ch of cmd){s.textContent+=ch;term.scrollTop=term.scrollHeight;await sleep(35+Math.random()*45)}
  c.remove();await sleep(250);
}
const T0=Date.now();
const pipe=t=>'  |'+t.padEnd(17)+'|  ';
const LOGO=[
"     .-~~~~~~~~~~~-.     ",
"   .'  *     .    *  '.   ",
"  /  .    ___     .    \\  ",
pipe("  *    .'   '.   ."),
pipe("   .   :  AS  :  *"),
pipe(" .     '.___.'    "),
"  \\    *     .   *   /  ",
"   '.   .    *   .  .'   ",
"     '-.___________.-'     "
].map(l=>l.padEnd(27));
const LOGO_COLORS=['--v','--v','--p','--p','--c','--c','--p','--v','--v'];
const BLOCKS=['#ff5f56','#ffbd2e','#27c93f','#22d3ee','#a78bfa','#f472b6','#e6e4ff','#8b88b5'];
function ago(ms){const m=Math.floor(ms/60000),sec=Math.floor(ms/1000)%60;return m?m+' min'+(m>1?'s':'')+', '+sec+' secs':sec+' secs'}
function visitor(){
  const u=navigator.userAgent;
  const os=/Android/.test(u)?'Android':/iPhone|iPad/.test(u)?'iOS':/Windows/.test(u)?'Windows':/Mac/.test(u)?'macOS':/Linux/.test(u)?'Linux':'Unknown';
  const br=/Edg\//.test(u)?'Edge':/Firefox\//.test(u)?'Firefox':/Chrome\//.test(u)?'Chrome':/Safari\//.test(u)?'Safari':'Browser';
  return {os,br};
}
function nf(){
  const v=visitor(),k=t=>`<span class="k">${t}</span>`,g=t=>`<span class="p">${t}</span>`;
  const head=ME.user+'@'+ME.host;
  const info=[
    g(ME.user)+'<span class="d">@</span>'+g(ME.host),
    '<span class="d">'+'-'.repeat(head.length)+'</span>',
    k('OS')+'         AbzeeOS galaxy edition',
    k('Host')+'       '+v.os+' / '+v.br,
    k('Uptime')+'     '+ago(Date.now()-T0),
    k('Shell')+'      zsh',
    k('Resolution')+' '+innerWidth+'x'+innerHeight,
    k('Terminal')+'   galaxy-term',
    k('CPU')+'        '+(navigator.hardwareConcurrency||'?')+' threads',
    navigator.deviceMemory?k('Memory')+'     ~'+navigator.deviceMemory+' GB':null,
    '<span class="d">'+'-'.repeat(head.length)+'</span>',
    k('Name')+'       '+esc(ME.name),
    k('Role')+'       '+esc(ME.tagline.slice(0,2).join(' / ')),
    k('Cert')+'       '+esc(ME.certs.join(', ')),
    k('Focus')+'      AD · Mobile · Web · API · AI',
    k('Machines')+'    '+MACHINES.length+(MACHINES.length?'':' (coming soon)'),
    k('CTF Writeups')+' '+CTF_WRITEUPS.length+(CTF_WRITEUPS.length?'':' (coming soon)'),
    k('CTF Authored')+' '+CTF_AUTHORED.length+(CTF_AUTHORED.length?'':' (coming soon)'),
    k('Research')+'    '+RESEARCH.length+(RESEARCH.length?'':' (coming soon)'),
    '',
    BLOCKS.slice(0,8).map(c=>`<span style="background:${c}">   </span>`).join(''),
    BLOCKS.slice(0,8).map(c=>`<span style="background:${c};opacity:.55">   </span>`).join('')
  ].filter(x=>x!==null);
  const narrow=term.clientWidth<560;
  if(narrow)return info;
  const top=Math.max(0,Math.floor((info.length-LOGO.length)/2));
  const w=LOGO[0].length+2;
  return info.map((row,i)=>{
    const li=i-top,l=LOGO[li];
    const art=l?`<span style="color:var(${LOGO_COLORS[li]})">${esc(l.padEnd(w))}</span>`:' '.repeat(w);
    return art+row;
  });
}
const C={
  help:()=>['<span class="w">available commands</span>',
   ...['whoami','certs','machines','ctf','authored','research','skills','contact','neofetch','clear'].map(c=>`  <span class="chip" data-c="${c}">${c}</span>`),
   '<span class="d">tip: ↑/↓ history · Tab autocomplete</span>'],
  whoami:()=>[`<span class="k">${esc(ME.name)}</span>`,esc(ME.tagline.join(' · ')),esc(ME.bio)],
  certs:()=>ME.certs.map(c=>`<span class="w">[✓]</span> ${esc(c)}`),
  machines:()=>!MACHINES.length?['<span class="w">coming soon...</span>']:['<span class="d">DATE        PLATFORM    LEVEL   TITLE</span>',
   ...MACHINES.map(w=>`${w.d}  ${w.c.padEnd(10).slice(0,10)}  ${w.l.padEnd(6)}  <a href="${w.u}">${esc(w.t)}</a>`)],
  ctf:()=>!CTF_WRITEUPS.length?['<span class="w">coming soon...</span>']:CTF_WRITEUPS.map(c=>`<span class="w">[${esc(c.cat)}]</span> <a href="${c.u}">${esc(c.t)}</a> <span class="d">- ${esc(c.ev)}</span>`),
  authored:()=>!CTF_AUTHORED.length?['<span class="w">coming soon...</span>']:CTF_AUTHORED.map(c=>`<span class="w">[${esc(c.cat)}]</span> <a href="${c.u}">${esc(c.t)}</a> <span class="d">- ${esc(c.ev)}</span>`),
  research:()=>!RESEARCH.length?['<span class="w">coming soon...</span>']:RESEARCH.map(r=>`<span class="w">[${esc(r.c)}]</span> <a href="${r.u}">${esc(r.t)}</a> <span class="d">- ${esc(r.d)}</span>`),
  skills:()=>Object.entries(SKILLS).flatMap(([k,v])=>[`<span class="w">[${k}]</span>`,'  '+v.map(esc).join(' · ')]),
  contact:()=>[['blog',ME.blog],['github',ME.github],['x',ME.x],['linkedin',ME.linkedin]].map(([k,v])=>`${k.padEnd(9)}<a href="${v}" target="_blank" rel="noopener">${v}</a>`),
  neofetch:nf,
  fastfetch:nf,
  sudo:()=>['<span class="r">'+ME.user+' is not in the sudoers file. This incident will be reported.</span>'],
  cat:a=>a[0]==='flag.txt'?['<span class="w">flag{st4rs_4re_just_d1stant_sh3lls}</span>']:['<span class="r">cat: '+esc(a[0]||'')+': No such file</span>'],
  id:()=>['uid=1337('+ME.user+') gid=1337(hackers) groups=1337(hackers)']
};
const names=[...Object.keys(C),'clear'];
async function run(raw,auto){
  const [c,...a]=raw.trim().split(/\s+/);if(!c)return;
  if(c==='clear'){term.innerHTML='';return}
  auto?await typed(raw):line(PS()+esc(raw));
  C[c]?await out(C[c](a),40):await out([`<span class="r">${esc(c)}: command not found</span> <span class="d">(try help)</span>`]);
}
let hist=[],hi=0,busy=true;
function prompt(){
  const d=line('<div class="inl">'+PS()+'<input id="in" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="terminal input"></div>');
  const i=d.querySelector('input');i.focus({preventScroll:true});
  i.onkeydown=async e=>{
    if(e.key==='Enter'){const v=i.value;i.disabled=true;if(v.trim()){hist.push(v);hi=hist.length}await run(v);prompt()}
    else if(e.key==='ArrowUp'){e.preventDefault();if(hi>0)i.value=hist[--hi]}
    else if(e.key==='ArrowDown'){e.preventDefault();i.value=hi<hist.length-1?hist[++hi]:(hi=hist.length,'')}
    else if(e.key==='Tab'){e.preventDefault();const m=names.filter(n=>n.startsWith(i.value));if(m.length===1)i.value=m[0]}
  };
}
document.addEventListener('click',async e=>{
  const t=e.target.closest('[data-c]');
  if(t&&!busy){e.preventDefault();busy=true;term.querySelector('input:not(:disabled)')?.closest('.ln').remove();await run(t.dataset.c,true);busy=false;prompt();document.getElementById('hero').scrollIntoView({behavior:'smooth'})}
});
(async()=>{
  await out(['<span class="d">[ OK ] establishing secure session...</span>','<span class="d">[ OK ] loading profile...</span>','<span class="d">[ OK ] access granted</span>',''],240);
  await run('whoami',true);await sleep(200);
  await run('certs',true);
  line('');line('<span class="d">type</span> <span class="chip" data-c="help">help</span> <span class="d">for more.</span>');
  busy=false;prompt();
})();
})();
