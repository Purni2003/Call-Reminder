//ALL VARIBLES AND DOC SELECTIONS
let addNote = document.querySelector("#add-note");
let formContainer = document.querySelector(".form-container");
let closeForm = document.querySelector(".closeForm");
let stack = document.querySelector(".stack");
let upBtn = document.querySelector("#upBtn");
let downBtn = document.querySelector("#downBtn");
const form = document.querySelector("form");

const imageUrlInput = form.querySelector(
  'input[placeholder="https://example.com/photo.jpg"]',
);

const fullNameInput = form.querySelector(
  'input[placeholder="Enter full name"]',
);

const homeTownInput = form.querySelector(
  'input[placeholder="Enter home town"]',
);

const purposeInput = form.querySelector(
  'input[placeholder="Quick appointment note"]',
);

const categoryRadios = form.querySelectorAll('input[name="category"]');

// CODE STARTS HERE
//storing function
function saveToLocalStorage(obj) {
  //Purana localstorage data niaklo
  if (localStorage.getItem("tasks") === null) {
    let oldTasks = [];
    oldTasks.push(obj);
    localStorage.setItem("tasks", JSON.stringify(oldTasks));
  } else {
    let oldTasks = localStorage.getItem("tasks");
    oldTasks = JSON.parse(oldTasks);
    oldTasks.push(obj);
    localStorage.setItem("tasks", JSON.stringify(oldTasks));
  }
}

addNote.addEventListener("click", function () {
  formContainer.style.display = "initial";
});
closeForm.addEventListener("click", function () {
  formContainer.style.display = "none";
});
form.addEventListener("submit", function (det) {
  det.preventDefault();
  const imageUrl = imageUrlInput.value.trim();
  const fullName = fullNameInput.value.trim();
  const homeTown = homeTownInput.value.trim();
  const purpose = purposeInput.value.trim();

  let selected = false;
  categoryRadios.forEach(function (env) {
    if (env.checked) {
      selected = env.value;
    }
  });

  //Validation logic
  if (imageUrl === "") {
    alert("Please enter an Image URL.");
    return;
  }
  if (fullName === "") {
    alert("Please enter your Full Name.");
    return;
  }
  if (homeTown === "") {
    alert("Please enter your Home Town.");
    return;
  }
  if (purpose === "") {
    alert("Please enter the Purpose.");
    return;
  }
  if (!selected) {
    alert("Please select a Category");
    return;
  }

  saveToLocalStorage({
    imageUrl,
    fullName,
    homeTown,
    purpose,
    selected,
  });

  form.reset();
  formContainer.style.display = "none";
  showCards();
});

//Add card / show detail in cards
function showCards() {
  stack.innerHTML = "";
  let allTasks = JSON.parse(localStorage.getItem("tasks")) || [];

  allTasks.forEach(function (task) {
    const card = document.createElement("div");
    card.classList.add("card");

    // Image
    const img = document.createElement("img");
    img.classList.add("profile");
    img.src = task.imageUrl;
    img.alt = "Profile";

    // Name
    const h2 = document.createElement("h2");
    h2.textContent = task.fullName;

    // Info Container
    const info = document.createElement("div");
    info.classList.add("info");

    // Home Town Section
    const homeTownDiv = document.createElement("div");

    const homeTownP = document.createElement("p");
    homeTownP.textContent = "Home Town";

    const homeTownSpan = document.createElement("span");
    homeTownSpan.textContent = task.homeTown;

    homeTownDiv.append(homeTownP, homeTownSpan);

    // Bookings Section
    const bookingsDiv = document.createElement("div");

    const bookingsP = document.createElement("p");
    bookingsP.textContent = "Purpose";

    const bookingsSpan = document.createElement("span");
    bookingsSpan.textContent = task.purpose;

    bookingsDiv.append(bookingsP, bookingsSpan);

    // Add both sections to info
    info.append(homeTownDiv, bookingsDiv);

    // Actions Container
    const actions = document.createElement("div");
    actions.classList.add("actions");

    // Call Button
    const callBtn = document.createElement("button");
    callBtn.classList.add("call-btn");
    callBtn.textContent = "📞 Call";

    // Message Button
    const msgBtn = document.createElement("button");
    msgBtn.classList.add("msg-btn");
    msgBtn.textContent = "Message";

    // Add buttons
    actions.append(callBtn, msgBtn);

    // Assemble Card
    card.append(img, h2, info, actions);

    // Add to stack
    document.querySelector(".stack").appendChild(card);
  });
  updateStack();
}
showCards();
//Updating stack
function updateStack() {
  const cards = document.querySelectorAll(".stack .card");

  cards.forEach(function (card, index) {
    if (index < 3) {
      card.style.zIndex = 3 - index;
      card.style.transform = `translateY(${index * 10}px) scale(${1 - index * 0.02})`;
      card.style.opacity = "1";
    } else {
      card.style.zIndex = 0;
      card.style.opacity = 0;
    }
  });
}
//last card shows in front
upBtn.addEventListener("click", function () {
  const lastChild = stack.lastElementChild;
  if (lastChild) {
    stack.insertBefore(lastChild, stack.firstElementChild);
    //update
    updateStack();
  }
});
//first card go in the end
downBtn.addEventListener("click", function () {
  const firstChild = stack.firstElementChild;
  if (firstChild) {
    stack.appendChild(firstChild);
    //update
    updateStack();
  }
});
