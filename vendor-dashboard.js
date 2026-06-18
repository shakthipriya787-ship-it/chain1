const vendorSession = JSON.parse(
    sessionStorage.getItem("vendorSession") || "null"
);
const rememberedVendor = JSON.parse(
    localStorage.getItem("rememberedVendorLogin") || "null"
);
const vendorName = document.getElementById("vendorName");
const vendorWelcomeName = document.getElementById("vendorWelcomeName");

function showCelebrationPopup(message, options = {}) {
    const existingPopup = document.querySelector(".celebration-popup-overlay");
    if(existingPopup){
        existingPopup.remove();
    }

    const overlay = document.createElement("div");
    overlay.className = "celebration-popup-overlay";

    const popup = document.createElement("div");
    popup.className = "celebration-popup";

    const actions = options.confirm
        ? `<div class="celebration-popup-actions">
            <button type="button" class="popup-btn popup-btn-secondary" data-popup-cancel>Cancel</button>
            <button type="button" class="popup-btn popup-btn-primary" data-popup-confirm>Yes</button>
          </div>`
        : `<button type="button" class="popup-btn popup-btn-primary" data-popup-ok>OK</button>`;

    popup.innerHTML = `
        <div class="celebration-emoji">🎉</div>
        <h2>${options.title || "Great News!"}</h2>
        <p>${message}</p>
        ${actions}
    `;

    overlay.appendChild(popup);
    document.body.appendChild(overlay);

    const closePopup = () => overlay.remove();

    overlay.querySelector("[data-popup-ok]")?.addEventListener("click", closePopup);
    overlay.querySelector("[data-popup-cancel]")?.addEventListener("click", closePopup);
    overlay.querySelector("[data-popup-confirm]")?.addEventListener("click", () => {
        closePopup();
        options.onConfirm?.();
    });
}

function getVendorNameFromEmail(email) {
    const namePart = email.split("@")[0].replace(/[._-]+/g, " ").trim();

    if(!namePart){
        return "Vendor";
    }

    return namePart
        .split(" ")
        .filter(Boolean)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(" ");
}

function updateName(name) {
    if (vendorName) vendorName.textContent = name;
    if (vendorWelcomeName) vendorWelcomeName.textContent = name;
}

if (vendorSession?.name) {
    updateName(vendorSession.name);
} else if (rememberedVendor?.email) {
    updateName(getVendorNameFromEmail(rememberedVendor.email));
}

// Logout Button

const logoutLink = document.querySelector(".logout-menu-item a");

if(logoutLink){
    logoutLink.addEventListener("click", (e) => {

        e.preventDefault();

        showCelebrationPopup("Are you sure you want to logout?", {
            title: "Confirm Logout",
            confirm: true,
            onConfirm: () => {
            sessionStorage.removeItem("vendorSession");
            window.location.href = "Login.html";
            },
        });

    });
}

// Dashboard Menu Active State

const menuItems =
document.querySelectorAll(".dashboard-menu li");

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        menuItems.forEach(i =>
            i.classList.remove("active")
        );

        item.classList.add("active");

    });

});

// Auto Update KPI Demo

setInterval(() => {

    const shipmentCard =
    document.querySelector(".card h2");

    if(shipmentCard){

        let value =
        parseInt(shipmentCard.innerText);

        shipmentCard.innerText =
        value + Math.floor(Math.random() * 2);

    }

}, 10000);


// Sidebar navigation toggle logic
const hamburgerBtn = document.getElementById('hamburgerBtn');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('sidebarOverlay');
const hamburgerIcon = hamburgerBtn?.querySelector('i');

function setSidebarState(isOpen) {
  if (sidebar) sidebar.classList.toggle('active', isOpen);
  if (overlay) overlay.classList.toggle('active', isOpen);
  if (hamburgerBtn) hamburgerBtn.setAttribute('aria-expanded', String(isOpen));

  if (hamburgerIcon) {
    hamburgerIcon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  }
}

function toggleSidebar() {
  const isOpen = sidebar ? sidebar.classList.contains('active') : false;
  setSidebarState(!isOpen);
}

if (hamburgerBtn && sidebar) {
  hamburgerBtn.addEventListener('click', toggleSidebar);
  if (overlay) {
    overlay.addEventListener('click', () => setSidebarState(false));
  }

  const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
  if (sidebarCloseBtn) {
    sidebarCloseBtn.addEventListener('click', () => setSidebarState(false));
  }

  sidebar.querySelectorAll('.sidebar-menu a').forEach((link) => {
    link.addEventListener('click', () => {
      setSidebarState(false);
    });
  });
}
