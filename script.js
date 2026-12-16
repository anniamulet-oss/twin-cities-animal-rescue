const pets=[{name:"Milo",type:"Cat",desc:"Friendly tabby ready for adoption."},{name:"Bella",type:"Dog",desc:"Gentle dog who loves walks."},{name:"Clover",type:"Small Pet",desc:"Sweet guinea pig looking for a home."}];
const interests=["Volunteer","Foster","Adoption information"];
function renderPets(filter){const box=document.getElementById("petResults");if(!box)return;box.innerHTML="";pets.filter(p=>filter==="All"||p.type===filter).forEach(p=>{const card=document.createElement("article");card.innerHTML=`<h3>${p.name}</h3><p>${p.type}</p><p>${p.desc}</p><button data-pet="${p.name}">Save favorite</button>`;box.appendChild(card);});}
function saveFavorite(name){localStorage.setItem("favoritePet",name);showFavorite();}
function showFavorite(){const el=document.getElementById("favoriteMessage");const fav=localStorage.getItem("favoritePet");if(el&&fav)el.textContent=`Your saved favorite is ${fav}.`;}
function validateForm(event){const name=document.getElementById("name"),email=document.getElementById("email");let valid=true;
 document.getElementById("nameError").textContent=name.value.trim().length<2?"Please enter your full name.":"";if(name.value.trim().length<2)valid=false;
 const emailOk=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value);document.getElementById("emailError").textContent=emailOk?"":"Please enter a valid email address.";if(!emailOk)valid=false;
 if(!valid)event.preventDefault();else{localStorage.setItem("visitorName",name.value);localStorage.setItem("visitorEmail",email.value);}}
document.addEventListener("DOMContentLoaded",()=>{renderPets("All");showFavorite();
 document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{renderPets(b.dataset.filter);localStorage.setItem("petFilter",b.dataset.filter);}));
 document.addEventListener("click",e=>{if(e.target.dataset.pet)saveFavorite(e.target.dataset.pet);});
 const form=document.querySelector("form");if(form){form.addEventListener("submit",validateForm);
  const n=localStorage.getItem("visitorName"),em=localStorage.getItem("visitorEmail");
  if(n)document.getElementById("name").value=n;if(em)document.getElementById("email").value=em;}
 const savedFilter=localStorage.getItem("petFilter");if(savedFilter)renderPets(savedFilter);});
