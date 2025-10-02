// ===== DATA: 4 places × 3 hotels each (each hotel has 4 booking links) =====
const travelData = [
  {
    destination: "Paris, France",
    hotels: [
      {
        name: "Hotel Lumière",
        img: "images/paris-hotel1.jpg",
        pricePerNight: 20000,
        amenities: ["WiFi", "Breakfast", "City View"],
        reviews: ['"Amazing stay!"', '"Perfect honeymoon spot."'],
        bookingSites: [
          { id: "mmt", name: "MakeMyTrip", url: "https://www.makemytrip.com", price: 19000, offer: "10% off", cls: "site-mmt", siteReviews: ['"Excellent service"', '"Loved the breakfast"'] },
          { id: "goi", name: "Goibibo", url: "https://www.goibibo.com", price: 18500, offer: "₹500 cashback", cls: "site-goibibo", siteReviews: ['"Super comfy rooms"', '"Great location"'] },
          { id: "hot", name: "Hotels.com", url: "https://www.hotels.com", price: 19500, offer: "Free cancellation", cls: "site-hotels", siteReviews: ['"Very clean"', '"Good flexibility"'] },
          { id: "exp", name: "Expedia", url: "https://www.expedia.com", price: 19200, offer: "Bundle discount", cls: "site-expedia", siteReviews: ['"Saved on combo"', '"Helpful support"'] }
        ]
      },
      {
        name: "Eiffel Stay",
        img: "images/paris-hotel2.jpg",
        pricePerNight: 15000,
        amenities: ["WiFi", "Near Metro", "Restaurant"],
        reviews: ['"Great location."', '"Value for money."'],
        bookingSites: [
          { id: "mmt", name: "MakeMyTrip", url: "https://www.makemytrip.com", price: 14800, offer: "15% off", cls: "site-mmt", siteReviews: ['"Friendly staff"', '"Good breakfast"'] },
          { id: "goi", name: "Goibibo", url: "https://www.goibibo.com", price: 14950, offer: "App deal 10%", cls: "site-goibibo", siteReviews: ['"Comfortable stay"', '"Central location"'] },
          { id: "hot", name: "Hotels.com", url: "https://www.hotels.com", price: 15100, offer: "Rewards nights", cls: "site-hotels", siteReviews: ['"Great rewards"', '"Nice room"'] },
          { id: "exp", name: "Expedia", url: "https://www.expedia.com", price: 15000, offer: "Free cancellation", cls: "site-expedia", siteReviews: ['"Easy refund"', '"Helpful staff"'] }
        ]
      },
      {
        name: "Paris Comfort Inn",
        img: "images/paris-hotel3.jpg",
        pricePerNight: 12000,
        amenities: ["WiFi", "Spa", "Pet Friendly"],
        reviews: ['"Cozy and quiet."', '"Lovely staff."'],
        bookingSites: [
          { id: "mmt", name: "MakeMyTrip", url: "https://www.makemytrip.com", price: 11800, offer: "10% off cards", cls: "site-mmt", siteReviews: ['"Clean rooms"', '"Nice breakfast"'] },
          { id: "goi", name: "Goibibo", url: "https://www.goibibo.com", price: 11950, offer: "Wallet cashback", cls: "site-goibibo", siteReviews: ['"Good price"', '"Convenient location"'] },
          { id: "hot", name: "Hotels.com", url: "https://www.hotels.com", price: 12200, offer: "Member discount", cls: "site-hotels", siteReviews: ['"Easy booking"', '"Comfortable beds"'] },
          { id: "exp", name: "Expedia", url: "https://www.expedia.com", price: 12100, offer: "Bundle deals", cls: "site-expedia", siteReviews: ['"Helpful discounts"', '"Nice staff"'] }
        ]
      }
    ]
  },

  {
    destination: "Bali, Indonesia",
    hotels: [
      {
        name: "Bali Beach Resort",
        img: "images/bali-hotel1.jpg",
        pricePerNight: 12000,
        amenities: ["Private Beach", "Pool", "Spa"],
        reviews: ['"Magical sunsets!"', '"Best surf spots."'],
        bookingSites: [
          { id: "mmt", name: "MakeMyTrip", url: "https://www.makemytrip.com", price: 11500, offer: "10% off", cls: "site-mmt", siteReviews: ['"Beautiful view"', '"Great pool"'] },
          { id: "goi", name: "Goibibo", url: "https://www.goibibo.com", price: 11800, offer: "Cashback", cls: "site-goibibo", siteReviews: ['"Perfect location"', '"Good food"'] },
          { id: "hot", name: "Hotels.com", url: "https://www.hotels.com", price: 11950, offer: "Free cancellation", cls: "site-hotels", siteReviews: ['"Flexible policies"', '"Friendly staff"'] },
          { id: "exp", name: "Expedia", url: "https://www.expedia.com", price: 11700, offer: "Bundle deal", cls: "site-expedia", siteReviews: ['"Saved on combo"', '"Value pack"'] }
        ]
      },
      {
        name: "Ubud Villa",
        img: "images/bali-hotel2.jpg",
        pricePerNight: 10000,
        amenities: ["Private Pool", "Garden", "Spa"],
        reviews: ['"Very relaxing."', '"Loved the villa!"'],
        bookingSites: [
          { id: "mmt", name: "MakeMyTrip", url: "https://www.makemytrip.com", price: 9800, offer: "15% off", cls: "site-mmt", siteReviews: ['"Quiet area"', '"Excellent spa"'] },
          { id: "goi", name: "Goibibo", url: "https://www.goibibo.com", price: 9900, offer: "Wallet rewards", cls: "site-goibibo", siteReviews: ['"Cozy villa"', '"Amazing garden"'] },
          { id: "hot", name: "Hotels.com", url: "https://www.hotels.com", price: 9950, offer: "Member discount", cls: "site-hotels", siteReviews: ['"Nice host"', '"Good service"'] },
          { id: "exp", name: "Expedia", url: "https://www.expedia.com", price: 9920, offer: "Special rate", cls: "site-expedia", siteReviews: ['"Great package"', '"Helpful staff"'] }
        ]
      },
      {
        name: "Kuta Beach Resort",
        img: "images/bali-hotel3.jpg",
        pricePerNight: 8000,
        amenities: ["Beachfront", "Pool Bar", "WiFi"],
        reviews: ['"Right on the beach!"', '"Loved the nightlife nearby."'],
        bookingSites: [
          { id: "mmt", name: "MakeMyTrip", url: "https://www.makemytrip.com", price: 7800, offer: "10% off", cls: "site-mmt", siteReviews: ['"Great vibe"', '"Nice staff"'] },
          { id: "goi", name: "Goibibo", url: "https://www.goibibo.com", price: 7900, offer: "Flash sale", cls: "site-goibibo", siteReviews: ['"Awesome location"', '"Good price"'] },
          { id: "hot", name: "Hotels.com", url: "https://www.hotels.com", price: 8000, offer: "Rewards", cls: "site-hotels", siteReviews: ['"Convenient"', '"Clean rooms"'] },
          { id: "exp", name: "Expedia", url: "https://www.expedia.com", price: 7950, offer: "Bundle", cls: "site-expedia", siteReviews: ['"Nice offers"', '"Helpful team"'] }
        ]
      }
    ]
  },

  {
    destination: "Tokyo, Japan",
    hotels: [
      {
        name: "Tokyo Tower Hotel",
        img: "images/tokyo-hotel1.jpg",
        pricePerNight: 18000,
        amenities: ["WiFi", "Near Metro", "Skyline View"],
        reviews: ['"Loved Shibuya!"', '"Super clean and modern."'],
        bookingSites: [
          { id: "mmt", name: "MakeMyTrip", url: "https://www.makemytrip.com", price: 17500, offer: "10% off", cls: "site-mmt", siteReviews: ['"Great location"', '"Excellent service"'] },
          { id: "goi", name: "Goibibo", url: "https://www.goibibo.com", price: 17800, offer: "Free breakfast", cls: "site-goibibo", siteReviews: ['"Clean rooms"', '"Friendly staff"'] },
          { id: "hot", name: "Hotels.com", url: "https://www.hotels.com", price: 18200, offer: "Collect nights", cls: "site-hotels", siteReviews: ['"Points available"', '"Good amenities"'] },
          { id: "exp", name: "Expedia", url: "https://www.expedia.com", price: 17950, offer: "Flight+hotel combo", cls: "site-expedia", siteReviews: ['"Saved on combo"', '"Great offers"'] }
        ]
      },
      {
        name: "Shinjuku Stay",
        img: "images/tokyo-hotel2.jpg",
        pricePerNight: 14500,
        amenities: ["WiFi", "Shopping District", "Restaurant"],
        reviews: ['"Affordable and cozy."', '"Great staff!"'],
        bookingSites: [
          { id: "mmt", name: "MakeMyTrip", url: "https://www.makemytrip.com", price: 14200, offer: "10% off", cls: "site-mmt", siteReviews: ['"Nice location"', '"Good value"'] },
          { id: "goi", name: "Goibibo", url: "https://www.goibibo.com", price: 14400, offer: "Free cancellation", cls: "site-goibibo", siteReviews: ['"Comfortable stay"', '"Helpful staff"'] },
          { id: "hot", name: "Hotels.com", url: "https://www.hotels.com", price: 14600, offer: "Member perks", cls: "site-hotels", siteReviews: ['"Perks available"', '"Great breakfast"'] },
          { id: "exp", name: "Expedia", url: "https://www.expedia.com", price: 14550, offer: "App deal", cls: "site-expedia", siteReviews: ['"App discount"', '"Easy booking"'] }
        ]
      },
      {
        name: "Asakusa Inn",
        img: "images/tokyo-hotel3.jpg",
        pricePerNight: 8000,
        amenities: ["WiFi", "Temple Nearby", "Budget Stay"],
        reviews: ['"Great for budget travelers."', '"Very friendly staff."'],
        bookingSites: [
          { id: "mmt", name: "MakeMyTrip", url: "https://www.makemytrip.com", price: 7800, offer: "5% off", cls: "site-mmt", siteReviews: ['"Great value"', '"Perfect location"'] },
          { id: "goi", name: "Goibibo", url: "https://www.goibibo.com", price: 7900, offer: "Wallet cashback", cls: "site-goibibo", siteReviews: ['"Cheap and clean"', '"Helpful staff"'] },
          { id: "hot", name: "Hotels.com", url: "https://www.hotels.com", price: 8000, offer: "Rewards", cls: "site-hotels", siteReviews: ['"Easy booking"', '"Good connectivity"'] },
          { id: "exp", name: "Expedia", url: "https://www.expedia.com", price: 7950, offer: "Flash deal", cls: "site-expedia", siteReviews: ['"Nice last-minute deal"', '"Good location"'] }
        ]
      }
    ]
  },

  {
    destination: "New York, USA",
    hotels: [
      {
        name: "Times Square Hotel",
        img: "images/ny-hotel1.jpg",
        pricePerNight: 25000,
        amenities: ["WiFi", "City Center", "Bar"],
        reviews: ['"Incredible skyline view!"', '"Worth every penny."'],
        bookingSites: [
          { id: "mmt", name: "MakeMyTrip", url: "https://www.makemytrip.com", price: 24800, offer: "10% off", cls: "site-mmt", siteReviews: ['"Great location"', '"Loved the view"'] },
          { id: "goi", name: "Goibibo", url: "https://www.goibibo.com", price: 24950, offer: "Wallet cashback", cls: "site-goibibo", siteReviews: ['"Fast booking"', '"Good support"'] },
          { id: "hot", name: "Hotels.com", url: "https://www.hotels.com", price: 25200, offer: "Rewards", cls: "site-hotels", siteReviews: ['"Points earned"', '"Nice room"'] },
          { id: "exp", name: "Expedia", url: "https://www.expedia.com", price: 24900, offer: "Combo offer", cls: "site-expedia", siteReviews: ['"Saved a lot"', '"Great bundle"'] }
        ]
      },
      {
        name: "Central Park Lodge",
        img: "images/ny-hotel2.jpg",
        pricePerNight: 18000,
        amenities: ["WiFi", "Park View", "Gym"],
        reviews: ['"Perfect for families."', '"Nice and quiet."'],
        bookingSites: [
          { id: "mmt", name: "MakeMyTrip", url: "https://www.makemytrip.com", price: 17800, offer: "10% off", cls: "site-mmt", siteReviews: ['"Lovely view"', '"Good breakfast"'] },
          { id: "goi", name: "Goibibo", url: "https://www.goibibo.com", price: 17950, offer: "Wallet rewards", cls: "site-goibibo", siteReviews: ['"Nice staff"', '"Great location"'] },
          { id: "hot", name: "Hotels.com", url: "https://www.hotels.com", price: 18100, offer: "Member discount", cls: "site-hotels", siteReviews: ['"Comfortable"', '"Great gym"'] },
          { id: "exp", name: "Expedia", url: "https://www.expedia.com", price: 18050, offer: "Flash sale", cls: "site-expedia", siteReviews: ['"Good price"', '"Helpful staff"'] }
        ]
      },
      {
        name: "Brooklyn Budget Stay",
        img: "images/ny-hotel3.jpg",
        pricePerNight: 12000,
        amenities: ["WiFi", "Kitchenette", "Affordable"],
        reviews: ['"Cheap and cheerful."', '"Nice neighborhood."'],
        bookingSites: [
          { id: "mmt", name: "MakeMyTrip", url: "https://www.makemytrip.com", price: 11800, offer: "10% off", cls: "site-mmt", siteReviews: ['"Good price"', '"Clean rooms"'] },
          { id: "goi", name: "Goibibo", url: "https://www.goibibo.com", price: 11950, offer: "Wallet cashback", cls: "site-goibibo", siteReviews: ['"Cozy"', '"Helpful host"'] },
          { id: "hot", name: "Hotels.com", url: "https://www.hotels.com", price: 12100, offer: "Rewards", cls: "site-hotels", siteReviews: ['"Easy booking"', '"Nice lock-in rates"'] },
          { id: "exp", name: "Expedia", url: "https://www.expedia.com", price: 11980, offer: "Member deal", cls: "site-expedia", siteReviews: ['"Good value"', '"Nice staff"'] }
        ]
      }
    ]
  }
];

// ========== INDEX PAGE LOGIC ==========
(function initIndexPage(){
  const placeSelect = document.getElementById("place-select");
  if (!placeSelect) return; // not on index

  // populate places
  for (const p of travelData){
    const opt = document.createElement("option");
    opt.value = p.destination;
    opt.textContent = p.destination;
    placeSelect.appendChild(opt);
  }

  // handle search submit
  const form = document.getElementById("search-form");
  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    const dest = placeSelect.value;
    const checkin = document.getElementById("checkin").value;
    const checkout = document.getElementById("checkout").value;
    const adults = document.getElementById("adults").value;
    const children = document.getElementById("children").value;

    if (!dest || !checkin || !checkout){
      alert("Please choose place and dates.");
      return;
    }

    // navigate to details page with query params
    const qs = new URLSearchParams({ dest, checkin, checkout, adults, children }).toString();
    window.location.href = `details.html?${qs}`;
  });
})();

// ========== DETAILS PAGE LOGIC ==========
(function initDetailsPage(){
  const hotelList = document.getElementById("hotel-list");
  if (!hotelList) return; // not on details page

  const params = new URLSearchParams(window.location.search);
  const dest = params.get("dest");
  const checkin = params.get("checkin");
  const checkout = params.get("checkout");
  const adults = params.get("adults");
  const children = params.get("children");

  // show header summary
  const titleEl = document.getElementById("dest-title");
  const summaryEl = document.getElementById("trip-summary");
  titleEl.textContent = dest ? `Hotels in ${dest}` : "Available Hotels";
  summaryEl.textContent = (checkin && checkout) ? `Dates: ${checkin} → ${checkout} • ${adults} adult(s) • ${children} child(ren)` : "";

  const place = travelData.find(p => p.destination === dest);
  if (!place){
    hotelList.innerHTML = `<p style="padding:20px; text-align:center;">No data found for "${dest}". <a href="index.html">Go back</a></p>`;
    return;
  }

  // render each hotel
  place.hotels.forEach(hotel => {
    const card = document.createElement("article");
    card.className = "hotel-card";

    // left media
    const mediaDiv = document.createElement("div");
    mediaDiv.className = "hotel-media";
    const img = document.createElement("img");
    img.src = hotel.img;
    img.alt = hotel.name;
    mediaDiv.appendChild(img);

    // right content
    const content = document.createElement("div");
    content.className = "hotel-content";

    const title = document.createElement("div");
    title.className = "hotel-title";
    title.innerHTML = `<span style="display:block">${hotel.name}</span>`;

    const priceLine = document.createElement("div");
    priceLine.innerHTML = `<span class="price">₹${hotel.pricePerNight.toLocaleString()}</span> <span class="stars">${"⭐".repeat( Math.min(5, Math.floor(hotel.pricePerNight/5000)) )}</span>`;

    const amenDiv = document.createElement("div");
    amenDiv.className = "amenities";
    hotel.amenities.forEach(a=>{
      const s = document.createElement("span");
      s.textContent = a;
      amenDiv.appendChild(s);
    });

    const reviewEl = document.createElement("div");
    reviewEl.innerHTML = `<em>${hotel.reviews[0] || ""}</em>`;

    // booking sites grid
    const sitesGrid = document.createElement("div");
    sitesGrid.className = "booking-sites";

    hotel.bookingSites.forEach(site => {
      const sc = document.createElement("div");
      sc.className = `site-card ${site.cls}`;

      sc.innerHTML = `
        <div>
          <h4>${site.name}</h4>
          <p><strong>Price / night:</strong> ₹${site.price.toLocaleString()}</p>
          <p><strong>Offer:</strong> ${site.offer}</p>
          <p><strong>Amenities:</strong> ${hotel.amenities.join(" · ")}</p>
          <p><strong>Reviews:</strong></p>
          <ul>
            ${site.siteReviews.map(r => `<li>${r}</li>`).join("")}
          </ul>
        </div>
        <div>
          <button class="book-site-btn">Book on ${site.name}</button>
        </div>
      `;

      // on click - redirect to site with query params containing hotel + passenger info
      sc.querySelector(".book-site-btn").addEventListener("click", ()=>{
        const params = new URLSearchParams({
          dest: dest,
          hotel: hotel.name,
          checkin: checkin || "",
          checkout: checkout || "",
          adults: adults || 1,
          children: children || 0,
        }).toString();

        // open in new tab — include params
        const target = `${site.url}?${params}`;
        window.open(target, "_blank");
      });

      sitesGrid.appendChild(sc);
    });

    // assemble right content
    content.appendChild(title);
    content.appendChild(priceLine);
    content.appendChild(amenDiv);
    content.appendChild(reviewEl);
    content.appendChild(sitesGrid);

    // append to card
    card.appendChild(mediaDiv);
    card.appendChild(content);

    hotelList.appendChild(card);
  });
})();
