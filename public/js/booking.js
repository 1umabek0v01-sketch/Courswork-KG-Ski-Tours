const tourSelect = document.getElementById("tourId");
const form = document.getElementById("bookingForm");
const resultBox = document.getElementById("formResult");

// загрузка туров
async function loadTours() {
  try {
    const res = await fetch("/api/tours");
    const tours = await res.json();

    tourSelect.innerHTML = "";

    tours.forEach(tour => {
      const option = document.createElement("option");
      option.value = tour._id;   const tourSelect = document.getElementById("tourId");
const form = document.getElementById("bookingForm");
const resultBox = document.getElementById("formResult");

// загрузка туров
async function loadTours() {
  try {
    const res = await fetch("/api/tours");
    const tours = await res.json();

    tourSelect.innerHTML = "";

    tours.forEach(tour => {
      const option = document.createElement("option");
      option.value = tour._id;   
      option.textContent = `${tour.title} - ${tour.price} сом`;
      tourSelect.appendChild(option);
    });

  } catch (err) {
    console.log("Ошибка загрузки туров:", err);
  }
}

loadTours();

// отправка формы
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
    email: document.getElementById("email").value,
    tourId: document.getElementById("tourId").value,
    people: document.getElementById("people").value,
    comment: document.getElementById("comment").value
  };

  try {
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    if (!result.success) {
      resultBox.innerHTML = "❌ Ошибка: " + result.message;
      return;
    }

    resultBox.innerHTML = "✅ Бронирование успешно отправлено!";
    form.reset();

  } catch (err) {
    console.log(err);
    resultBox.innerHTML = "❌ Ошибка сервера";
  }
});
      option.textContent = `${tour.title} - ${tour.price} сом`;
      tourSelect.appendChild(option);
    });

  } catch (err) {
    console.log("Ошибка загрузки туров:", err);
  }
}

loadTours();

// отправка формы
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
    email: document.getElementById("email").value,
    tourId: document.getElementById("tourId").value,
    people: document.getElementById("people").value,
    comment: document.getElementById("comment").value
  };

  try {
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    if (!result.success) {
      resultBox.innerHTML = "❌ Ошибка: " + result.message;
      return;
    }

    resultBox.innerHTML = "✅ Бронирование успешно отправлено!";
    form.reset();

  } catch (err) {
    console.log(err);
    resultBox.innerHTML = "❌ Ошибка сервера";
  }
});