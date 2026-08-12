function toggleMenu(){document.getElementById('navlinks').classList.toggle('open')}
function searchSite(){
  const q=document.getElementById('searchInput').value.trim().toLowerCase();
  if(!q){alert('Please enter a search term.');return}
  const links=[...document.querySelectorAll('.notice-list a,.links-grid a,.card')];
  const found=links.find(x=>x.textContent.toLowerCase().includes(q));
  if(found){found.scrollIntoView({behavior:'smooth',block:'center'});found.style.outline='3px solid #c89b3c';setTimeout(()=>found.style.outline='',1800)}
  else alert('No matching information found on this page.');
}
