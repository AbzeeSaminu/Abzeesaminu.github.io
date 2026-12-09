---
---
const ME = {
  user: "abzeesaminu", host: "blog",
  name: "Abzee Saminu",
  realName: "Abduljalal Saminu",
  tagline: ["Penetration Tester", "Mobile Pentester", "API Hacker", "AI Researcher", "CTF Author", "Security Researcher", "Technical Writer"],
  bio: "Abduljalal Saminu. PNPT certified penetration tester and CTF author. I love security and breaking things the ethical way, and I document my work so people new to the field can learn from it. I do security research too, including AI and API hacking. Outside of security, I love playing games.",
  certs: ["PNPT"],
  github: "https://github.com/AbzeeSaminu",
  x: "https://x.com/AbzeeSaminu",
  linkedin: "https://ng.linkedin.com/in/abzee-saminu-5ba253236",
  blog: "https://abzeesaminu.github.io"
};
const MACHINES = [
{%- assign items = site.machines | sort: "date" | reverse -%}
{%- for m in items %}
  { t: {{ m.title | jsonify }}, c: {{ m.platform | default: "" | jsonify }}, l: {{ m.level | default: "" | jsonify }}, d: "{{ m.date | date: '%Y-%m-%d' }}", u: {{ m.url | jsonify }}, tags: {{ m.tags | default: empty | jsonify }} }{% unless forloop.last %},{% endunless %}
{%- endfor %}
];
const CTF_WRITEUPS = [
{%- assign items = site["ctf-writeups"] | sort: "date" | reverse -%}
{%- for w in items %}
  { t: {{ w.title | jsonify }}, ev: {{ w.event | default: "" | jsonify }}, cat: {{ w.category | default: "" | jsonify }}, pts: {{ w.points | default: 0 | jsonify }}, d: "{{ w.date | date: '%Y-%m-%d' }}", u: {{ w.url | jsonify }}, tags: {{ w.tags | default: empty | jsonify }} }{% unless forloop.last %},{% endunless %}
{%- endfor %}
];
const CTF_AUTHORED = [
{%- assign items = site["ctf-authored"] | sort: "date" | reverse -%}
{%- for c in items %}
  { t: {{ c.title | jsonify }}, ev: {{ c.event | default: "" | jsonify }}, cat: {{ c.category | default: "" | jsonify }}, pts: {{ c.points | default: 0 | jsonify }}, d: "{{ c.date | date: '%Y-%m-%d' }}", u: {{ c.url | jsonify }}, note: {{ c.note | default: "" | jsonify }} }{% unless forloop.last %},{% endunless %}
{%- endfor %}
];
const RESEARCH = [
{%- assign items = site.research | sort: "date" | reverse -%}
{%- for r in items %}
  { t: {{ r.title | jsonify }}, c: {{ r.category | default: "" | jsonify }}, d: "{{ r.date | date: '%Y-%m-%d' }}", u: {{ r.url | jsonify }}, note: {{ r.summary | default: "" | jsonify }}, tags: {{ r.tags | default: empty | jsonify }} }{% unless forloop.last %},{% endunless %}
{%- endfor %}
];
const SKILLS = {
  "Focus":["Active Directory","Mobile Pentesting","Web Application Security","API Hacking","AI Security","Security Research"],
  "Network & AD":["Nmap","NetExec","BloodHound","Impacket","Responder","Certipy","Metasploit"],
  "Web":["Burp Suite","ffuf","sqlmap"],
  "Mobile":["Frida","Objection","MobSF","jadx","adb"],
  "Scripting":["Python","Bash","PowerShell"]
};
