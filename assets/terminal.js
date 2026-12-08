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
const C={
  help:()=>['<span class="w">available commands</span>',
   ...['whoami','certs','writeups','ctf','skills','contact','neofetch','clear'].map(c=>`  <span class="chip" data-c="${c}">${c}</span>`),
   '<span class="d">tip: ↑/↓ history · Tab autocomplete</span>'],
  whoami:()=>[`<span class="k">${esc(ME.name)}</span>`,esc(ME.tagline.join(' · ')),esc(ME.bio)],
  certs:()=>ME.certs.map(c=>`<span class="w">[✓]</span> ${esc(c)}`),
  writeups:()=>!WRITEUPS.length?['<span class="w">coming soon...</span>']:['<span class="d">DATE        PLATFORM    LEVEL   TITLE</span>',
   ...WRITEUPS.map(w=>`${w.d}  ${w.c.padEnd(10).slice(0,10)}  ${w.l.padEnd(6)}  <a href="${w.u}">${esc(w.t)}</a>`)],
  ctf:()=>!CTFS.length?['<span class="w">coming soon...</span>']:CTFS.map(c=>`<span class="w">[${esc(c.cat)}]</span> <a href="${c.u}">${esc(c.t)}</a> <span class="d">- ${esc(c.ev)}</span>`),
  skills:()=>Object.entries(SKILLS).flatMap(([k,v])=>[`<span class="w">[${k}]</span>`,'  '+v.map(esc).join(' · ')]),
  contact:()=>[['blog',ME.blog],['github',ME.github],['x',ME.x],['linkedin',ME.linkedin]].map(([k,v])=>`${k.padEnd(9)}<a href="${v}" target="_blank" rel="noopener">${v}</a>`),
  neofetch:()=>[`<span class="p">${ME.user}</span>@<span class="p">${ME.host}</span>`,'-----------------','<span class="k">OS</span>      Kali GNU/Linux','<span class="k">Cert</span>    '+esc(ME.certs.join(', ')),'<span class="k">Role</span>    CTF Author','<span class="k">Mission</span> root it, write it, teach it'],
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
