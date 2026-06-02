const container = document.getElementById("toursContainer");

let allTours = [];

async function loadTours() {
  try {
    const res = await fetch("/api/tours");
    allTours = await res.json();
    renderTours(allTours);
  } catch (err) {
    console.log(err);
  }
}

function renderTours(tours) {
  container.innerHTML = "";

  tours.forEach(tour => {
    const card = document.createElement("div");

    card.className = "card";
    card.innerHTML = `
      <img src="${tour.image}" alt="${tour.title}">
      <div class="card-body">
        <h3>${tour.title}</h3>
        <p>${tour.description}</p>
        <p><b>${tour.price} сом</b></p>
      </div>
    `;

    container.appendChild(card);
  });
}

// фильтр
document.getElementById("resortFilter")?.addEventListener("change", filterTours);
document.getElementById("priceFilter")?.addEventListener("change", filterTours);

function filterTours() {
  let filtered = [...allTours];

  const resort = document.getElementById("resortFilter").value;
  const price = document.getElementById("priceFilter").value;

  if (resort) {
    filtered = filtered.filter(t => t.resort === resort);
  }

  if (price) {
    filtered = filtered.filter(t => t.price <= Number(price));
  }

  renderTours(filtered);
}

loadTours();