import{i as a,S as f}from"./assets/vendor-9AWuiCC5.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))s(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function t(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(e){if(e.ep)return;e.ep=!0;const r=t(e);fetch(e.href,r)}})();const d=void 0,m="https://pixabay.com/api/",l=document.querySelector("#search-form"),p=document.querySelector("#gallery"),u=document.querySelector("#loader");let c=null;l.addEventListener("submit",n=>{n.preventDefault();const o=l.elements.searchQuery.value.trim();if(!o){a.warning({message:"Please enter a search query!",position:"topRight"});return}p.innerHTML="",u.classList.add("is-visible");const t=new URLSearchParams({key:d,q:o,image_type:"photo",orientation:"horizontal",safesearch:"true"});fetch(`${m}?${t}`).then(s=>{if(!s.ok)throw new Error("Network response was not ok");return s.json()}).then(s=>{if(s.hits.length===0){a.info({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}h(s.hits),l.reset()}).catch(s=>{a.error({message:"Something went wrong. Please try again!",position:"topRight"}),console.error(s)}).finally(()=>{u.classList.remove("is-visible")})});function h(n){const o=n.map(t=>`
        <li class="gallery-item">
          <a href="${t.largeImageURL}">
            <img
              src="${t.webformatURL}"
              alt="${g(t.tags)}"
              loading="lazy"
            />
          </a>
          <div class="image-info">
            <p><b>Likes</b><br>${t.likes}</p>
            <p><b>Views</b><br>${t.views}</p>
            <p><b>Comments</b><br>${t.comments}</p>
            <p><b>Downloads</b><br>${t.downloads}</p>
          </div>
        </li>
      `).join("");p.insertAdjacentHTML("beforeend",o),c?c.refresh():c=new f(".gallery a",{captionsData:"alt",captionDelay:250})}function g(n){return String(n).replace(/[&<>"']/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[o])}
//# sourceMappingURL=index.js.map
