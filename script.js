/* =========================
   REGISTER
========================= */
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        localStorage.setItem("email", email);
        localStorage.setItem("password", password);

        alert("Ro‘yxatdan o‘tildi!");
        window.location.href = "index.html";
    });
}


/* =========================
   LOGIN
========================= */
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        if (
            email === localStorage.getItem("email") &&
            password === localStorage.getItem("password")
        ) {
            window.location.href = "dashboard.html";
        } else {
            alert("Email yoki parol noto‘g‘ri");
        }
    });
}


/* =========================
   USER EMAIL
========================= */
const userEmail = document.getElementById("userEmail");
if (userEmail) {
    userEmail.innerText = localStorage.getItem("email");
}


/* =========================
   SECTION SWITCH
========================= */
function showSection(section) {

    const sections = [
        "dashboardSection",
        "locationSection",
        "tadbirkorSection",
        "haydovchiSection",
        "yuklarSection",
        "mashinalarSection",
        "callcenterSection"
    ];

    sections.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = "none";
    });

    if (section === "dashboard")
        document.getElementById("dashboardSection").style.display = "flex";

    if (section === "location")
        document.getElementById("locationSection").style.display = "flex";

    if (section === "tadbirkor")
        document.getElementById("tadbirkorSection").style.display = "flex";

    if (section === "haydovchi")
        document.getElementById("haydovchiSection").style.display = "flex";

    if (section === "yuklar")
        document.getElementById("yuklarSection").style.display = "block";

    if (section === "mashinalar")
        document.getElementById("mashinalarSection").style.display = "block";

    if (section === "callcenter")
        document.getElementById("callcenterSection").style.display = "flex";
}


/* =========================
   PROFILE MENU
========================= */
function toggleProfileMenu() {
    const menu = document.getElementById("profileMenu");
    menu.style.display =
        menu.style.display === "block" ? "none" : "block";
}

function logout() {
    window.location.href = "index.html";
}


/* =========================
   LOCATION CALCULATE
========================= */
const regions = {
    "Toshkent": [0, 0],
    "Samarqand": [3, 2],
    "Jizzax": [2, 1],
    "Buxoro": [6, 2],
    "Navoiy": [5, 1],
    "Andijon": [7, 4],
    "Farg‘ona": [6, 4],
    "Namangan": [7, 3],
    "Qashqadaryo": [4, 3],
    "Surxondaryo": [5, 5],
    "Xorazm": [8, 1],
    "Sirdaryo": [1, 1]
};

function calculateRoute() {

    let from = document.getElementById("fromRegion").value;
    let to = document.getElementById("toRegion").value;

    let fromCoord = regions[from];
    let toCoord = regions[to];

    let dx = fromCoord[0] - toCoord[0];
    let dy = fromCoord[1] - toCoord[1];

    let distance = Math.sqrt(dx * dx + dy * dy) * 100;
    distance = Math.round(distance);

    let price = distance * 3000;

    document.getElementById("distance").innerText =
        distance + " km";

    document.getElementById("price").innerText =
        price.toLocaleString() + " so'm";
}


/* =========================
   SAVE CARGO
========================= */
function saveCargo() {

    let type = document.getElementById("cargoType").value;
    let custom = document.getElementById("customCargo").value;
    let weight = document.getElementById("cargoWeight").value;
    let price = document.getElementById("cargoPrice").value;
    let from = document.getElementById("cargoFrom").value;
    let to = document.getElementById("cargoTo").value;

    let cargoName = custom ? custom : type;

    let cargos = JSON.parse(localStorage.getItem("cargos")) || [];

    let cargoId =
        "YM-" + String(cargos.length + 1).padStart(4, "0");

    cargos.push({
        id: cargoId,
        name: cargoName,
        from: from,
        to: to,
        weight: weight,
        price: price,
        status: "active"
    });

    localStorage.setItem("cargos", JSON.stringify(cargos));

    loadCargos();
    updateDashboard();

    alert("Yuk e'lon qilindi!");
}


/* =========================
   LOAD CARGOS
========================= */
function loadCargos() {

    let cargos = JSON.parse(localStorage.getItem("cargos")) || [];
    let cargoList = document.getElementById("cargoList");

    if (!cargoList) return;

    cargoList.innerHTML = "";

    cargos.forEach((cargo, index) => {

        cargoList.innerHTML += `
            <div class="cargo-card">

                <p><b>ID:</b> ${cargo.id}</p>
                <h4>${cargo.name}</h4>

                <p>📍 ${cargo.from} → ${cargo.to}</p>
                <p>⚖️ ${cargo.weight} tonna</p>
                <p>💰 ${Number(cargo.price).toLocaleString()} so'm</p>

                <button onclick="showCargoDetail(${index})">
                    Batafsil
                </button>

                <button onclick="takeCargo(${index})"
                    ${cargo.status === "taken" ? "disabled" : ""}>
                    Buyurtma olish
                </button>

                <button class="delete-btn"
                        onclick="deleteCargo(${index})">
                    O‘chirish
                </button>

            </div>
        `;
    });
}


/* =========================
   CARGO DETAIL
========================= */
function showCargoDetail(index){

    let cargos = JSON.parse(localStorage.getItem("cargos")) || [];
    let cargo = cargos[index];

    document.getElementById("modalContent").innerHTML = `
        <p><b>ID:</b> ${cargo.id}</p>
        <p><b>Yuk turi:</b> ${cargo.name}</p>
        <p><b>Yo'nalish:</b> ${cargo.from} → ${cargo.to}</p>
        <p><b>Og'irligi:</b> ${cargo.weight} tonna</p>
        <p><b>Narx:</b> ${Number(cargo.price).toLocaleString()} so'm</p>
    `;

    document.getElementById("detailModal").style.display = "flex";
}


/* =========================
   TAKE CARGO
========================= */
function takeCargo(index){

    let cargos = JSON.parse(localStorage.getItem("cargos")) || [];
    cargos[index].status = "taken";

    localStorage.setItem("cargos", JSON.stringify(cargos));

    loadCargos();
    updateDashboard();
}


/* =========================
   DELETE CARGO
========================= */
function deleteCargo(index){

    let cargos = JSON.parse(localStorage.getItem("cargos")) || [];
    cargos.splice(index, 1);

    localStorage.setItem("cargos", JSON.stringify(cargos));

    loadCargos();
    updateDashboard();
}


/* =========================
   SAVE CAR
========================= */
function saveCar(){

    let model = document.getElementById("carModel").value;
    let number = document.getElementById("carNumber").value;
    let capacity = document.getElementById("carCapacity").value;
    let price = document.getElementById("carPrice").value;
    let location = document.getElementById("carLocation").value;

    let cars = JSON.parse(localStorage.getItem("cars")) || [];

    let carId =
        "CAR-" + String(cars.length + 1).padStart(4, "0");

    cars.push({
        id: carId,
        model: model,
        number: number,
        capacity: capacity,
        price: price,
        location: location
    });

    localStorage.setItem("cars", JSON.stringify(cars));

    loadCars();
    updateDashboard();

    alert("Mashina qo‘shildi!");
}


/* =========================
   LOAD CARS
========================= */
function loadCars(){

    let cars = JSON.parse(localStorage.getItem("cars")) || [];
    let carList = document.getElementById("carList");

    if(!carList) return;

    carList.innerHTML = "";

    cars.forEach((car, index) => {

        carList.innerHTML += `
            <div class="cargo-card">

                <p><b>ID:</b> ${car.id}</p>
                <h4>${car.model}</h4>
                <p>🚘 ${car.number}</p>
                <p>⚖️ ${car.capacity} tonna</p>
                <p>📍 ${car.location}</p>
                <p>💰 ${Number(car.price).toLocaleString()} so'm</p>

                <button onclick="showCarDetail(${index})">
                    Batafsil
                </button>

                <button class="delete-btn"
                        onclick="deleteCar(${index})">
                    O‘chirish
                </button>

            </div>
        `;
    });
}


/* =========================
   CAR DETAIL
========================= */
function showCarDetail(index){

    let cars = JSON.parse(localStorage.getItem("cars")) || [];
    let car = cars[index];

    document.getElementById("modalContent").innerHTML = `
        <p><b>ID:</b> ${car.id}</p>
        <p><b>Mashina:</b> ${car.model}</p>
        <p><b>Raqami:</b> ${car.number}</p>
        <p><b>Hajmi:</b> ${car.capacity} tonna</p>
        <p><b>Joylashuvi:</b> ${car.location}</p>
        <p><b>Narx:</b> ${Number(car.price).toLocaleString()} so'm</p>
    `;

    document.getElementById("detailModal").style.display = "flex";
}


/* =========================
   DELETE CAR
========================= */
function deleteCar(index){

    let cars = JSON.parse(localStorage.getItem("cars")) || [];
    cars.splice(index, 1);

    localStorage.setItem("cars", JSON.stringify(cars));

    loadCars();
    updateDashboard();
}


/* =========================
   MODAL CLOSE
========================= */
function closeModal(){
    document.getElementById("detailModal").style.display = "none";
}


/* =========================
   DASHBOARD COUNTER
========================= */
function updateDashboard(){

    let cargos = JSON.parse(localStorage.getItem("cargos")) || [];
    let cars = JSON.parse(localStorage.getItem("cars")) || [];

    let active = cargos.filter(c => c.status === "active").length;

    document.getElementById("cargoCount").innerText =
        cargos.length + " ta";

    document.getElementById("carCount").innerText =
        cars.length + " ta";

    document.getElementById("activeCargoCount").innerText =
        active + " ta";
}


/* =========================
   PAGE LOAD
========================= */
window.onload = function () {
    loadCargos();
    loadCars();
    updateDashboard();
};
