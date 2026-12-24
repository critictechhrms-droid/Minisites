const search=document.querySelector("#search");
const tiles=[...document.querySelectorAll(".tile")];
function filter(){
  const query=search.value.trim().toLowerCase();
  let visible=0;
  tiles.forEach(tile=>{
    const match=tile.dataset.name.toLowerCase().includes(query);
    tile.hidden=!match;
    if(match) visible++;
  });
  document.querySelector("#count").textContent=visible+" of "+tiles.length+" designs";
  document.querySelector("#empty").hidden=visible!==0;
}
search.addEventListener("input",filter);
