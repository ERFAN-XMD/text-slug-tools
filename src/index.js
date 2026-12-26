function slugify(text){return String(text||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,100);}
function titleCase(text){return String(text||'').toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());}
function truncate(text,max=100){const s=String(text||'');return s.length<=max?s:s.slice(0,Math.max(0,max-1)).trimEnd()+'…';}
function extractHashtags(text){return[...new Set(String(text||'').match(/#[\p{L}\p{N}_]+/gu)||[])];}
function extractMentions(text){return[...new Set(String(text||'').match(/@[\w.]+/g)||[])];}
function cleanText(text){return String(text||'').replace(/\s+/g,' ').trim();}
module.exports={slugify,titleCase,truncate,extractHashtags,extractMentions,cleanText};
