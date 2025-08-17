let users = [
   
   {
    name: "Sahitya Ghosh",
    pic: "https://images.unsplash.com/photo-1729701163957-85ba5dc5b971?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8",
    bio: "silent chaos in loud world | not for everyone",
   },
   {
    name: "John Doe",
    pic: "https://plus.unsplash.com/premium_photo-1755197546002-ba0b81c95385?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1fHx8ZW58MHx8fHx8",
    bio: "Just another guy trying to make it in the world.",
   },
   {
    name: "Jane Smith",
    pic: "https://images.unsplash.com/photo-1755131181749-3ad0ef32f9fd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyMnx8fGVufDB8fHx8fA%3D%3D",
    bio: "Creative mind with a passion for art and design.",
   },
   {
    name: "Alice Johnson",
    pic: "https://images.unsplash.com/photo-1754951433192-cf5d42c3d3c9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyNnx8fGVufDB8fHx8fA%3D%3D",
    bio: "Tech enthusiast and coffee lover.",
   },
   {
    name: "Bob Brown",
    pic: "https://images.unsplash.com/photo-1755241113927-59fdee524a0c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyNHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Avid traveler and photographer.",
   },
   {
    name: "Charlie Davis",
    pic: "https://plus.unsplash.com/premium_photo-1749669869018-8a33825100f0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzM3x8fGVufDB8fHx8fA%3D%3D",
    bio: "Foodie and amateur chef.",
   },
   {
    name: "David Wilson",
    pic: "https://images.unsplash.com/photo-1753701718038-93e51d416a4f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1MHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Fitness enthusiast and outdoor adventurer.",
   }
]


let h2 = document.createElement("h2");


const cardsContainer = document.querySelector(".cards");
const searchbar = document.querySelector(".searchbar");

function createUserCard(user) {
  const card = document.createElement("div");
  card.classList.add("card");

  // Background image
  const img = document.createElement("img");
  img.src = user.pic;
  img.classList.add("bg-img");

  // Blurred layer
  const blurredlayer = document.createElement("div");
  blurredlayer.classList.add("blurred-layer");
  blurredlayer.style.backgroundImage = `url(${user.pic})`;
  blurredlayer.style.backgroundSize = "cover";

  // Shine
  const shine = document.createElement("div");
  shine.classList.add("shine");

  // Content
  const content = document.createElement("div");
  content.classList.add("content");

  // Badge
  const badge = document.createElement("div");
  badge.classList.add("badge");
  badge.textContent = "Premium";

  // Name & bio
  const h3 = document.createElement("h3");
  h3.textContent = user.name;

  const p = document.createElement("p");
  p.textContent = user.bio;

  // Button
  const button = document.createElement("button");
  button.classList.add("cta-button");
  button.textContent = "View Profile";
  button.onclick = () => alert(`Viewing profile of ${user.name}`);

  // Build structure
  content.append(badge, h3, p, button);
  card.append(img, blurredlayer, shine, content);

  return card;
}

function showUsers(arr) {
  cardsContainer.innerHTML = ""; // clear old cards
  const fragment = document.createDocumentFragment();
  arr.forEach(user => fragment.appendChild(createUserCard(user)));
  cardsContainer.appendChild(fragment);
}

// Initial render
showUsers(users);

// Live search
searchbar.addEventListener("input", () => {
  const query = searchbar.value.trim().toLowerCase();

  const filtered = query
    ? users.filter(user => user.name.toLowerCase().startsWith(query))
    : users;

  cardsContainer.innerHTML = "";

  if (filtered.length === 0) {
    const h2 = document.createElement("h2"); 
    h2.textContent = "No User Found"; 
      h2.style.color = "white"; 
      h2.style.textAlign = "center";
    cardsContainer.appendChild(h2);
  } else {
    showUsers(filtered);
  }
});
