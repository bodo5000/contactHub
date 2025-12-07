var fullNameInput = document.getElementById("fullName");
var phoneNumberInput = document.getElementById("phoneNumber");
var emailInput = document.getElementById("email");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var notesInput = document.getElementById("notes");
var favInput = document.getElementById("favorites");
var emergencyInput = document.getElementById("emergency");
var saveBtn = document.getElementById("save");
var addBtn = document.getElementById("add-btn");
var formOverlay = document.getElementById("form-overlay");
var closeBtn = document.getElementById("close");
var cancelBtn = document.getElementById("cancel");
var form = document.querySelector("form");
var searchInput = document.getElementById("search");
var contactHeaderText = document.getElementById("contact-header-text");
var contactFullInfo = document.getElementById("contact-fullInfo-component");
var analysis = document.getElementById("analysis");
var contactFavorites = document.getElementById("contact-favorites");
var contactEmergency = document.getElementById("contact-emergency");
var updateBtn = document.getElementById("update");
var selectColors = {
  family: "text-blue",
  friends: "text-green",
  work: "text-purple",
  school: "text-orange",
  others: "text-red",
};
var contactsList;

// localStorage.removeItem("contacts");
if (localStorage.getItem("contacts") != null) {
  contactsList = JSON.parse(localStorage.getItem("contacts"));
} else {
  contactsList = [];
}

displayAll();
displayAnalysisComponent();
displayFavoritesSection();
displayEmergencySection();
contactHeaderText.innerHTML = `Manage and organize your ${contactsList.length} contacts`;

// forms
form.addEventListener("submit", function (e) {
  e.preventDefault();
});
function closeFormLayOut() {
  formOverlay.classList.add("d-none");
}
addBtn.addEventListener("click", function () {
  formOverlay.classList.remove("d-none");
  clearInputsValidationClasses();
});
closeBtn.addEventListener("click", function () {
  closeFormLayOut();
  clearInputs();
  clearInputsValidationClasses();
  saveBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");
  localStorage.removeItem("contactIndex");
});
cancelBtn.addEventListener("click", function () {
  closeFormLayOut();
  clearInputs();
  clearInputsValidationClasses();
  saveBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");
  localStorage.removeItem("contactIndex");
});

//helpers
function isInputChecked(input) {
  return input.checked;
}

function checkSelectGroup() {
  if (groupInput.value === "select group") return "";

  return groupInput.value;
}

function clearInputs() {
  fullNameInput.value = "";
  phoneNumberInput.value = "";
  emailInput.value = "";
  addressInput.value = "";
  groupInput.value = "select group";
  notesInput.value = "";
  favInput.checked = false;
  emergencyInput.checked = false;
}

function clearInputsValidationClasses() {
  fullNameInput.classList.remove("is-valid");
  fullNameInput.classList.remove("is-invalid");
  phoneNumberInput.classList.remove("is-valid");
  phoneNumberInput.classList.remove("is-invalid");
  email.classList.remove("is-valid");
  email.classList.remove("is-invalid");
}

function getBadge(word) {
  var wordArray = word.split(" ");
  var firstLetter = wordArray[0][0].toUpperCase();
  if (wordArray.length > 1) {
    var secondLetter = wordArray[1][0].toUpperCase();
    return firstLetter + secondLetter;
  }
  return firstLetter;
}

function countTargetAnalysis(list, whatToCount) {
  var counter = 0;
  for (var i = 0; i < list.length; i++) {
    if (list[i][whatToCount]) {
      counter++;
    }
  }
  return counter;
}

function toggleProperty(prop, contactIndex) {
  contactsList[contactIndex][prop] = !contactsList[contactIndex][prop];
  localStorage.setItem("contacts", JSON.stringify(contactsList));
  displayAll();
  displayAnalysisComponent();
  displayFavoritesSection();
  displayEmergencySection();
  contactHeaderText.innerHTML = `Manage and organize your ${contactsList.length} contacts`;
}

function validateInputs(element) {
  var validateRegex = {
    fullName: /^[a-z\s]{2,50}$/,
    phoneNumber: /^01[0125][0-9]{8}$/,
    email: /^[A-Z]\w{3,10}@(yahoo|gmail)\.(com|net)$/i,
  };

  if (validateRegex[element.id].test(element.value)) {
    element.classList.remove("is-invalid");
    element.classList.add("is-valid");
    element.nextElementSibling.classList.add("d-none");
  } else {
    element.classList.remove("is-valid");
    element.classList.add("is-invalid");
    element.nextElementSibling.classList.remove("d-none");
  }
}

function isNumberDuplicate(phoneNumber) {
  for (var i = 0; i < contactsList.length; i++) {
    if (contactsList[i].phoneNumber == phoneNumber) {
      return true;
    }
  }

  return false;
}

function checkInputsBeforeSubmit() {
  if (fullNameInput.value == "") {
    return "name input is required";
  }

  if (/^[a-z\s]{2,50}$/.test(fullNameInput.value) == false) {
    return "name must be at least 2 characters and max off 50 characters";
  }

  if (phoneNumberInput.value == "") {
    return "phone number is required";
  }

  if (/^01[0125][0-9]{8}$/.test(phoneNumberInput.value) == false) {
    return "please enter valid phone number";
  }

  if (emailInput.value == "") {
    return null;
  }

  if (
    /^[A-Z]\w{3,10}@(yahoo|gmail)\.(com|net)$/i.test(emailInput.value) == false
  ) {
    return "enter a valid email";
  }

  return null;
}

// cruds
function store() {
  var contactItem = {
    fullName: fullNameInput.value,
    phoneNumber: phoneNumberInput.value,
    email: emailInput.value,
    address: addressInput.value,
    group: checkSelectGroup(),
    notes: notesInput.value,
    isFavorites: isInputChecked(favInput),
    isEmergency: isInputChecked(emergencyInput),
  };

  var isInputsValidValue = checkInputsBeforeSubmit();

  if (isNumberDuplicate(contactItem.phoneNumber)) {
    isInputsValidValue = "phone number already exists";
  }

  if (isInputsValidValue != null) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      target: "#form-overlay",
      text: `${isInputsValidValue}`,
    });
  } else {
    contactsList.push(contactItem);
    localStorage.setItem("contacts", JSON.stringify(contactsList));
    Swal.fire({
      title: "Done!",
      text: "contact created successfully!",
      icon: "success",
    });
    closeFormLayOut();
    clearInputs();
    clearInputsValidationClasses();
  }
}

function displayAll() {
  var content = ``;

  for (var i = 0; i < contactsList.length; i++) {
    content += fullContactInfoComponent(contactsList[i], i);
  }

  if (content == "") {
    contactFullInfo.innerHTML = `<h2>There is no contact yet </h2>`;
  } else {
    contactFullInfo.innerHTML = content;
  }
}

function displaySearchResult() {
  var content = ``;

  for (var i = 0; i < contactsList.length; i++) {
    if (
      contactsList[i].fullName
        .toLowerCase()
        .includes(searchInput.value.toLowerCase()) ||
      contactsList[i].phoneNumber
        .toLowerCase()
        .includes(searchInput.value.toLowerCase())
    ) {
      content += fullContactInfoComponent(contactsList[i], i);
    }
  }

  if (content == "") {
    contactFullInfo.innerHTML = `<h2>There is no contact yet </h2>`;
  } else {
    contactFullInfo.innerHTML = content;
  }
}

function displayFavoritesSection() {
  var content = ``;
  for (var i = 0; i < contactsList.length; i++) {
    if (contactsList[i].isFavorites) {
      content += contactFavoritesMinComponent(contactsList[i]);
    }

    if (content == "") {
      contactFavorites.innerHTML =
        "<h5 class='text-gray f-lg py-3 text-center'>there is no favorites yet</h5>";
    } else {
      contactFavorites.innerHTML = content;
    }
  }
}

function displayEmergencySection() {
  var content = ``;
  for (var i = 0; i < contactsList.length; i++) {
    if (contactsList[i].isEmergency) {
      content += contactEmergencyMinComponent(contactsList[i]);
    }
  }
  if (content == "") {
    contactEmergency.innerHTML =
      "<h5 class='text-gray f-lg py-3 text-center'>there is no emergency yet</h5>";
  } else {
    contactEmergency.innerHTML = content;
  }
}

function displayAnalysisComponent() {
  analysis.innerHTML = analysisComponent();
}

function deleteContact(contactIndex) {
  contactsList.splice(contactIndex, 1);
  localStorage.setItem("contacts", JSON.stringify(contactsList));
}

function deleteEvent(contactIndex) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't to delete this contact!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      deleteContact(contactIndex);
      Swal.fire({
        title: "Deleted!",
        text: "Your contact has been deleted.",
        icon: "success",
      });
      displayAll();
      displayAnalysisComponent();
      displayFavoritesSection();
      displayEmergencySection();
      contactHeaderText.innerHTML = `Manage and organize your ${contactsList.length} contacts`;
    }
  });
}

function edit(contactIndex) {
  fullNameInput.value = contactsList[contactIndex].fullName;
  phoneNumberInput.value = contactsList[contactIndex].phoneNumber;
  emailInput.value = contactsList[contactIndex].email;
  addressInput.value = contactsList[contactIndex].address;
  groupInput.value = contactsList[contactIndex].group;
  notesInput.value = contactsList[contactIndex].notes;
  favInput.checked = contactsList[contactIndex].isFavorites;
  emergencyInput.checked = contactsList[contactIndex].isEmergency;

  console.log(contactsList[contactIndex].group);
  formOverlay.classList.remove("d-none");
  saveBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");
  localStorage.setItem("contactIndex", contactIndex);
}

function update() {
  contactIndex = localStorage.getItem("contactIndex");
  var updatedContact = {
    fullName: fullNameInput.value,
    phoneNumber: phoneNumberInput.value,
    email: emailInput.value,
    address: addressInput.value,
    group: checkSelectGroup(),
    notes: notesInput.value,
    isFavorites: isInputChecked(favInput),
    isEmergency: isInputChecked(emergencyInput),
  };

  var isInputsValidValue = checkInputsBeforeSubmit(updatedContact.phoneNumber);

  if (
    isNumberDuplicate(updatedContact.phoneNumber) &&
    updatedContact.phoneNumber != contactsList[contactIndex].phoneNumber
  ) {
    isInputsValidValue = "phone number already exists";
  }

  if (isInputsValidValue != null) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      target: "#form-overlay",
      text: `${isInputsValidValue}`,
    });
  } else {
    contactsList.splice(contactIndex, 1, updatedContact);
    localStorage.setItem("contacts", JSON.stringify(contactsList));
    Swal.fire({
      title: "Done!",
      text: "contact updated successfully!",
      icon: "success",
    });
    closeFormLayOut();
    clearInputs();
    clearInputsValidationClasses();
    saveBtn.classList.remove("d-none");
    updateBtn.classList.add("d-none");
    localStorage.removeItem("contactIndex");
  }
}

saveBtn.addEventListener("click", function () {
  store();
  displayAll();
  displayAnalysisComponent();
  displayFavoritesSection();
  displayEmergencySection();
  contactHeaderText.innerHTML = `Manage and organize your ${contactsList.length} contacts`;
});

updateBtn.addEventListener("click", function () {
  update();
  displayAll();
  displayAnalysisComponent();
  displayFavoritesSection();
  displayEmergencySection();
  contactHeaderText.innerHTML = `Manage and organize your ${contactsList.length} contacts`;
});

searchInput.addEventListener("input", displaySearchResult);

//components
function fullContactInfoComponent(contact, contactIndex) {
  var badge = getBadge(contact.fullName);
  return `<div class="col-sm-6">
                  <div class="bg-white shadow-sm rounded-4">
                    <div class="p-3">
                      <div class="d-flex align-items-center column-gap-3 mb-3">
                        <div
                          class="contact-image d-flex align-items-center justify-content-center ${
                            badge.length > 1
                              ? "bg-green"
                              : "bg-bottom-orange-gradient "
                          } rounded-4"
                        >
                          <span class="fs-5 fw-bold text-white">${badge}</span>
                        </div>
                        <div>
                          <h3 class="mb-0 fs-5 fw-bold">${contact.fullName}</h3>
                          <div
                            class="d-flex align-items-center column-gap-2 mt-2"
                          >
                            <div
                              class="contact-icon bg-light-blue d-flex align-items-center justify-content-center rounded-2"
                            >
                              <i class="fa fa-phone fa-2xs text-blue"></i>
                            </div>
                            <span class="f-sm text-gray">${
                              contact.phoneNumber
                            }</span>
                          </div>
                        </div>
                      </div>
                      <div class="align-items-center column-gap-2 mt-2 ${
                        contact.email != "" ? "d-flex" : "d-none"
                      }">
                        <div
                          class="contact-icon bg-light-purple d-flex align-items-center justify-content-center rounded-2"
                        >
                          <i class="fa fa-envelope fa-2xs text-purple"></i>
                        </div>
                        <span class="f-sm text-gray">${contact.email}</span>
                      </div>
                      <div class="align-items-center column-gap-2 mt-2 ${
                        contact.address != "" ? "d-flex" : "d-none"
                      }">
                        <div
                          class="contact-icon bg-light-green d-flex align-items-center justify-content-center rounded-2"
                        >
                          <i class="fa fa-location-dot fa-2xs text-green"></i>
                        </div>
                        <span class="f-sm text-gray">${contact.address}</span>
                      </div>
                      <div class="f-xs mt-3 ${
                        selectColors[contact.group] != undefined
                          ? selectColors[contact.group]
                          : ""
                      } 
                      ${contact.group != "" ? "d-block" : "d-none"}">
                      ${contact.group}
                      </div>
                    </div>
                    <div
                      class="bg-deep-white p-3 rounded-bottom-4 d-flex justify-content-between"
                    >
                      <div
                        class="d-flex column-gap-2 align-items-center contact-calls"
                      >
                        <a
                          href="tel:${contact.phoneNumber}"
                          class="text-decoration-none d-flex align-items-center justify-content-center bg-light-green rounded-2"
                          style="width: 30px; height: 30px"
                        >
                          <i class="fa fa-phone text-green"></i>
                        </a>
                        <button
                          class="border-0 p-1 bg-light-purple text-purple rounded-2 ${
                            contact.email != "" ? "d-inline-block" : "d-none"
                          }"
                        >
                          <i class="fa fa-envelope"></i>
                        </button>
                      </div>
                      <div>
                        <ul
                          class="list-unstyled mb-0 d-flex align-items-center column-gap-2 contact-nav"
                        >
                          <li>
                            <button class="border-0 bg-deep-white" onclick="toggleProperty('isFavorites', ${contactIndex})">
                              <i class="${
                                contact.isFavorites
                                  ? "fa-solid fa-star text-orange"
                                  : "text-gray fa-regular fa-star"
                              }"></i>
                            </button>
                          </li>
                          <li>
                            <button class="border-0 bg-deep-white" onclick="toggleProperty('isEmergency', ${contactIndex})">
                              <i class="${
                                contact.isEmergency
                                  ? "fa fa-heart-pulse text-red"
                                  : "fa-regular fa-heart text-gray"
                              }"></i>
                            </button>
                          </li>
                          <li>
                            <button class="border-0 bg-deep-white" onclick="edit(${contactIndex})">
                              <i class="fa fa-pen text-gray"></i>
                            </button>
                          </li>
                          <li>
                            <button class="border-0 bg-deep-white" onclick="deleteEvent(${contactIndex})">
                              <i class="fa fa-trash text-gray"></i>
                            </button>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>`;
}

function analysisComponent() {
  return `  <div class="col-md-4">
            <div
              class="d-flex align-items-center column-gap-3 bg-white p-3 rounded-4 shadow-sm"
            >
              <div
                class="contacts-info-icon d-flex align-items-center justify-content-center bg-blue rounded-3"
              >
                <i class="fa fa-users text-white"></i>
              </div>
              <div>
                <p class="mb-0 text-gray">Total</p>
                <span class="fw-bold fs-4">${contactsList.length}</span>
              </div>
            </div>
          </div>
          <div class="col-md-4">
            <div
              class="d-flex align-items-center column-gap-3 bg-white p-3 rounded-4 shadow-sm"
            >
              <div
                class="contacts-info-icon d-flex align-items-center justify-content-center bg-bottom-orange-gradient rounded-3"
              >
                <i class="fa fa-star text-white"></i>
              </div>
              <div>
                <p class="mb-0 text-gray">Favorites</p>
                <span class="fw-bold fs-4">${countTargetAnalysis(
                  contactsList,
                  "isFavorites"
                )}</span>
              </div>
            </div>
          </div>
          <div class="col-md-4">
            <div
              class="d-flex align-items-center column-gap-3 bg-white p-3 rounded-4 shadow-sm"
            >
              <div
                class="contacts-info-icon d-flex align-items-center justify-content-center bg-red rounded-3"
              >
                <i class="fa fa-heart-pulse text-white"></i>
              </div>
              <div>
                <p class="mb-0 text-gray">Emergency</p>
                <span class="fw-bold fs-4">${countTargetAnalysis(
                  contactsList,
                  "isEmergency"
                )}</span>
              </div>
            </div>
          </div>`;
}

function contactFavoritesMinComponent(contactItem) {
  var badge = getBadge(contactItem.fullName);
  return `<div
                  class="p-2 d-flex align-items-center column-gap-3 mb-2 bg-light"
                >
                  <div
                    class="ul-icon ${
                      badge.length > 1
                        ? "bg-green"
                        : "bg-bottom-orange-gradient"
                    } d-flex align-items-center justify-content-center rounded-3"
                  >
                    <span class="text-white fw-bold">${badge}</span>
                  </div>
                  <div>
                    <h5 class="mb-0 fs-6 fw-bold">${contactItem.fullName}</h5>
                    <p class="mb-0 f-xs text-gray">${
                      contactItem.phoneNumber
                    }</p>
                  </div>
                  <a
                    class="contact-icon bg-light-green rounded-2 d-flex align-items-center justify-content-center ms-auto text-decoration-none"
                    href="tel:${contactItem.phoneNumber}"
                  >
                    <i class="fa fa-phone fa-xs text-green"></i>
                  </a>
                </div>`;
}

function contactEmergencyMinComponent(contactItem) {
  var badge = getBadge(contactItem.fullName);
  return `<div
                  class="p-2 d-flex align-items-center column-gap-3 mb-2 bg-light"
                >
                  <div
                    class="ul-icon ${
                      badge.length > 1
                        ? "bg-green"
                        : "bg-bottom-orange-gradient"
                    } d-flex align-items-center justify-content-center rounded-3"
                  >
                    <span class="text-white fw-bold">${badge}</span>
                  </div>

                  <div>
                    <h5 class="mb-0 fs-6 fw-bold">${contactItem.fullName}</h5>
                    <p class="mb-0 f-xs text-gray">${
                      contactItem.phoneNumber
                    }</p>
                  </div>

                  <a
                    class="contact-icon bg-light-red rounded-2 d-flex align-items-center justify-content-center ms-auto text-decoration-none"
                    href="tel:${contactItem.phoneNumber}"
                  >
                    <i class="fa fa-phone fa-xs text-red"></i>
                  </a>
                </div>`;
}
