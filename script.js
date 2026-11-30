// Example posts shown when the project is opened for the first time.
const sampleItems = [
  {
    type: "Found",
    name: "Blue water bottle",
    category: "Accessories",
    date: "2026-11-28",
    location: "Outside the library",
    university: "Delhi University",
    campus: "North Campus",
    contact: "Ask at the library desk"
  },
  {
    type: "Lost",
    name: "Black wireless earbuds",
    category: "Electronics",
    date: "2026-11-27",
    location: "Student cafeteria",
    university: "University of Mumbai",
    campus: "Kalina Campus",
    contact: "student@example.edu"
  },
  {
    type: "Found",
    name: "Green notebook",
    category: "Books & stationery",
    date: "2026-11-26",
    location: "Arts Block",
    university: "Delhi University",
    campus: "South Campus",
    contact: "Department office"
  }
];

// Get saved posts from this browser, or use sample posts.
let items = JSON.parse(localStorage.getItem("campusFindItems")) || sampleItems;

function saveItems() {
  localStorage.setItem("campusFindItems", JSON.stringify(items));
}

// Add a new lost or found post from the home page form.
const form = document.querySelector("#item-form");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = new FormData(form);

    const newItem = {
      type: formData.get("type"),
      name: formData.get("name"),
      category: formData.get("category"),
      date: formData.get("date"),
      location: formData.get("location"),
      university: formData.get("university"),
      campus: formData.get("campus"),
      contact: formData.get("contact")
    };

    items.unshift(newItem);
    saveItems();
    form.reset();

    alert("Your item has been added to the board!");
  });
}

// Show the posts on the browse page.
const itemList = document.querySelector("#item-list");

if (itemList) {
  const searchInput = document.querySelector("#search");
  const categoryFilter = document.querySelector("#filter-category");
  const universityFilter = document.querySelector("#filter-university");
  const emptyMessage = document.querySelector("#empty-message");
  const itemCount = document.querySelector("#item-count");

  function showItems() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedUniversity = universityFilter.value;

    const matchingItems = items.filter(function (item) {
      const text = (item.name + " " + item.location + " " + item.campus).toLowerCase();
      const matchesSearch = text.includes(searchText);
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;
      const matchesUniversity =
        selectedUniversity === "all" || item.university === selectedUniversity;

      return matchesSearch && matchesCategory && matchesUniversity;
    });

    itemList.innerHTML = "";

    matchingItems.forEach(function (item) {
      const card = document.createElement("article");
      card.className = "item-card";

      const tag = document.createElement("span");
      tag.className = item.type === "Lost" ? "tag lost" : "tag";
      tag.textContent = item.type;

      const title = document.createElement("h3");
      title.textContent = item.name;

      const category = document.createElement("p");
      category.textContent = "Category: " + item.category;

      const location = document.createElement("p");
      location.textContent = "Location: " + item.location;

      const campus = document.createElement("p");
      campus.textContent = item.campus + " · " + item.university;

      const contact = document.createElement("p");
      contact.textContent = "Contact: " + (item.contact || "Not provided");

      card.append(tag, title, category, location, campus, contact);
      itemList.appendChild(card);
    });

    itemCount.textContent = matchingItems.length + " item(s) shown";
    emptyMessage.hidden = matchingItems.length > 0;
  }

  searchInput.addEventListener("input", showItems);
  categoryFilter.addEventListener("change", showItems);
  universityFilter.addEventListener("change", showItems);

  showItems();
}

// Put today's date in the report form by default.
const dateInput = document.querySelector("#date");

if (dateInput) {
  dateInput.valueAsDate = new Date();
}