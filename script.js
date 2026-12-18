let posts = [
  {
    name: "Ahmed Ali",
    time: "2h ago",
    image: "images/Weekend.jpg",
    caption: "Weekend trip with the family",
    likes: 120,
  },
  {
    name: "Mona Hassan",
    time: "5h ago",
    image: "images/codingSetup.png",
    caption: "My coding setup for tonight",
    likes: 85,
  },
  {
    name: "Omar Khaled",
    time: "1d ago",
    image: "images/dog.webp",
    caption: "Meet my new best friend",
    likes: 240,
  },
  {
    name: "Sara Mahmoud",
    time: "1d ago",
    image: "images/Pizza.jpg",
    caption: "Pizza night with friends",
    likes: 64,
  },
  {
    name: "Youssef Adel",
    time: "2d ago",
    image: "images/beach.jpg",
    caption: "Sunset at the beach",
    likes: 310,
  },
  {
    name: "Nour Ibrahim",
    time: "3d ago",
    image: "images/StudyDay.jpeg",
    caption: "Study day, wish me luck",
    likes: 47,
  },
];

const heading = document.createElement("h1");
heading.className = "text-2xl font-bold text-gray-900 mb-4";
heading.textContent = "My Posts";
document.body.appendChild(heading);

const container = document.createElement("div");
container.className = "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 bg-white p-5 rounded-xl border border-gray-200 shadow-sm";
document.body.appendChild(container);

posts.forEach((post) => {
  const card = document.createElement("div");
  card.className = "bg-white border border-gray-200 rounded-lg flex flex-col shadow-sm hover:shadow-md transition-shadow";

  const header = document.createElement("div");
  header.className = "p-3 pb-2";
  const nameEl = document.createElement("h2");
  nameEl.className = "text-sm font-bold text-gray-900";
  nameEl.textContent = post.name;
  const timeEl = document.createElement("p");
  timeEl.className = "text-xs text-gray-500 mt-0.5";
  timeEl.textContent = post.time;
  header.appendChild(nameEl);
  header.appendChild(timeEl);

  const imageEl = document.createElement("img");
  imageEl.className = "w-full h-28 object-cover";
  imageEl.src = post.image;
  imageEl.alt = post.caption;

  const body = document.createElement("div");
  body.className = "p-3 flex flex-col flex-grow";
  const captionEl = document.createElement("p");
  captionEl.className = "text-xs text-gray-700 mb-3";
  captionEl.textContent = post.caption;

  const footer = document.createElement("div");
  footer.className = "flex items-center justify-between";
  const likesEl = document.createElement("span");
  likesEl.className = "text-xs font-bold text-gray-600 flex items-center gap-1";
  likesEl.innerHTML = `<span class="text-orange-600">♥</span> ${post.likes} likes`;
  const likeBtn = document.createElement("button");
  likeBtn.className = "text-xs font-medium text-orange-600 border border-orange-500 rounded-md px-3 py-1 hover:bg-orange-600 hover:text-white transition-colors cursor-pointer";
  likeBtn.textContent = "Like";
  footer.appendChild(likesEl);
  footer.appendChild(likeBtn);

  body.appendChild(captionEl);
  body.appendChild(footer);

  card.appendChild(header);
  card.appendChild(imageEl);
  card.appendChild(body);
  
  container.appendChild(card);
});