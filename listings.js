const LISTINGS = [
  {img:"assets/maize.jpg",name:"Mahindi Meupe Daraja A",price:"TSh 950",unit:"/KG",farm:"Kilimo Bora Co-op",region:"Iringa, TZ",cta:"Weka Bei",tag:"GHALA"},
  {img:"assets/coffee.jpg",name:"Kahawa Arabica Kilimanjaro",price:"TSh 8,400",unit:"/KG",farm:"Mbinga Highland Growers",region:"Kilimanjaro, TZ",cta:"Omba Bei",tag:"EXPORT"},
  {img:"assets/cashew.jpg",name:"Korosho Ghafi (Raw)",price:"TSh 3,200",unit:"/KG",farm:"Mtwara Cashew Union",region:"Mtwara, TZ",cta:"Nunua Sasa",tag:"MSIMU"},
  {img:"assets/rice.jpg",name:"Mpunga Supa (Bulk)",price:"TSh 2,100",unit:"/KG",farm:"Mbeya Rice Millers",region:"Mbeya, TZ",cta:"Omba Bei"},
  {img:"assets/cassava.jpg",name:"Muhogo Mbichi",price:"TSh 680",unit:"/KG",farm:"Lindi Root Farmers",region:"Lindi, TZ",cta:"Nunua Sasa"},
  {img:"assets/sunflower.jpg",name:"Mbegu za Alizeti",price:"TSh 1,750",unit:"/KG",farm:"Singida Oilseeds",region:"Singida, TZ",cta:"Weka Bei"}
];

function renderListings(mountId, arr){
  const html = arr.map(i=>`
    <article class="item">
      <div class="thumb">
        <img src="${i.img}" alt="${i.name}" loading="lazy" />
        ${i.tag?`<div class="tag-l">${i.tag}</div>`:''}
      </div>
      <div class="body">
        <div>
          <div class="row">
            <h4>${i.name}</h4>
            <span class="price">${i.price}<span class="unit">${i.unit}</span></span>
          </div>
          <p class="meta">${i.farm} · ${i.region}</p>
        </div>
        <button class="buy" onclick="alert('Ombi limetumwa kwa ${i.farm}')">${i.cta}</button>
      </div>
    </article>
  `).join('');
  const el = document.getElementById(mountId);
  if(el) el.innerHTML = html;
}
