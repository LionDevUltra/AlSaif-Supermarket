// =========================================================
// EDIT ONLY THIS SECTION TO CUSTOMIZE FOR A CLIENT
// =========================================================
const STORE_DATA = {
  name: "Al-Saif Supermarket",
  owner: "Mohd. Rehan",
  initials: "AS",
  whatsappNumber: "919876543210", // Country code + number, no '+' or spaces
  phoneDisplay: "+91 98765 43210",
  email: "orders@alsaifsupermarket.in",
  address: "AL SAIF SUPERMARKET, Near Jama Masjid, Qila Road, Firdaus Nagar, Aligarh-202001, Uttar Pradesh",
  hours: "Monday – Sunday: 9:30 AM to 10:30 PM (Open all holidays)",
  freeDeliveryMin: "₹499",
  deliveryTime: "45 Min",
  productCount: "4,500+",
  rating: "4.8 ★",
  restockNote: "Morning harvest & dairy restocked at 7:00 AM",

  weeklyOffers: [
    {
      badge: "SAVE 18%",
      title: "Royal Classic Basmati Rice (5 kg)",
      desc: "Extra-long grain aged rice for everyday meals & biryani.",
      newPrice: "₹549",
      oldPrice: "₹670"
    },
    {
      badge: "COMBO DEAL",
      title: "Sunflower Cooking Oil (5L Jar)",
      desc: "Includes a FREE 1 kg pack of iodized salt with every 5L jar.",
      newPrice: "₹620",
      oldPrice: "₹745"
    },
    {
      badge: "FLAT ₹120 OFF",
      title: "Monthly Family Detergent Pack (4 kg)",
      desc: "Front & top load compatible stain-removal formula.",
      newPrice: "₹480",
      oldPrice: "₹600"
    }
  ]
};
// =========================================================

// Populate page content from STORE_DATA
document.getElementById("page-title").textContent = `${STORE_DATA.name} | Fresh Groceries & Fast Home Delivery`;
document.getElementById("announcement-text").textContent = `Free Same-Day Home Delivery on orders above ${STORE_DATA.freeDeliveryMin} | ${STORE_DATA.hours}`;
document.getElementById("brand-initials").textContent = STORE_DATA.initials;
document.getElementById("brand-name").textContent = STORE_DATA.name.replace(" Supermarket", "");
document.getElementById("call-link").href = `tel:${STORE_DATA.phoneDisplay.replace(/\s+/g, "")}`;

document.getElementById("metric-products").textContent = STORE_DATA.productCount;
document.getElementById("metric-delivery").textContent = STORE_DATA.deliveryTime;
document.getElementById("metric-rating").textContent = STORE_DATA.rating;
document.getElementById("restock-note").textContent = STORE_DATA.restockNote;
document.getElementById("delivery-perk").textContent = `Zero delivery fee for orders above ${STORE_DATA.freeDeliveryMin}`;
document.getElementById("whatsapp-submit-btn").textContent = `Send Order to ${STORE_DATA.name} WhatsApp`;

document.getElementById("visit-heading").textContent = `Visit ${STORE_DATA.name}`;
document.getElementById("store-owner").textContent = STORE_DATA.owner;
document.getElementById("store-address").textContent = STORE_DATA.address;
document.getElementById("store-hours").textContent = STORE_DATA.hours;
document.getElementById("store-contact").innerHTML = `Phone / WhatsApp: ${STORE_DATA.phoneDisplay}<br>Email: ${STORE_DATA.email}`;
document.getElementById("map-iframe").title = `${STORE_DATA.name} Location`;
document.getElementById("footer-copy").textContent = `© 2026 ${STORE_DATA.name}. All rights reserved.`;
document.getElementById("footer-owner").textContent = `Managed by ${STORE_DATA.owner}`;

// Render Weekly Offers cards
const offersContainer = document.getElementById("offers-container");
offersContainer.innerHTML = STORE_DATA.weeklyOffers.map(offer => `
  <div class="offer-card">
    <span class="discount-tag">${offer.badge}</span>
    <h3>${offer.title}</h3>
    <p class="offer-desc">${offer.desc}</p>
    <div class="price-row">
      <span class="price-new">${offer.newPrice}</span>
      <span class="price-old">${offer.oldPrice}</span>
    </div>
  </div>
`).join("");

// Navbar scroll shadow & mobile menu
const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navMenu.classList.remove("active"));
});

// WhatsApp Order Form Handler
document.getElementById("whatsapp-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("cust-name").value.trim();
  const address = document.getElementById("cust-address").value.trim();
  const items = document.getElementById("cust-items").value.trim();

  const message =
    `*New Grocery Order - ${STORE_DATA.name}*\n` +
    `*Store Owner:* ${STORE_DATA.owner}\n\n` +
    `*Customer:* ${name}\n` +
    `*Address:* ${address}\n\n` +
    `*Items List:*\n${items}`;

  const whatsappURL = `https://wa.me/${STORE_DATA.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, "_blank");
});
