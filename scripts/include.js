// include.js — dynamically loads partials into elements with data-include
(async function(){
async function loadFragment(url){
try{
const res = await fetch(url);
if(!res.ok) throw new Error('Failed to fetch ' + url);
return await res.text();
} catch(err) {
console.error(err);
return '<!-- Failed to load: ' + url + ' -->';
}
}


async function includeAll(){
const nodes = document.querySelectorAll('[data-include]');
for(const node of nodes){
const url = node.getAttribute('data-include');
const html = await loadFragment(url);
node.innerHTML = html;
}
}


// run on DOMContentLoaded
if(document.readyState === 'loading'){
document.addEventListener('DOMContentLoaded', includeAll);
} else includeAll();
})();