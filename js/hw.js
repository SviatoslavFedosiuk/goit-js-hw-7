// 1
// 1/2
const ulRef = document.querySelector('#categories');

const itemRef = ulRef.querySelectorAll(".item")
console.log(`Number of categories: ${itemRef.length}`);

// 2/2
itemRef.forEach((item) => {
    const title = item.querySelector("h2").textContent;
    const number = item.querySelectorAll("li").length
    console.log(`Categories: ${title}`);
    console.log(`Number of categories: ${number}`);

});

// 2

const ingredients = [
 'Картопля',
 'Гриби',
 'Часник',
 'Помідори',
 'Зелень',
 'Приправи',
];

const listRef = document.querySelector("#ingradients")
const items = ingredients.map(ingredient => {
    const li = document.createElement("li");
    li.textContent = ingredient;
    return li;

})
listRef.append(...items)
console.log(listRef);

// 3


const images = [
  {
    url: "https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    alt: "White and Black Long Fur Cat",
  },
  {
    url: "https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    alt: "Orange and White Koi Fish Near Yellow Koi Fish",
  },
  {
    url: "https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    alt: "Group of Horses Running",
  },
];
const galleryRef = document.querySelector("#gallery");
const imgIntoLi = images
  .map(
    (image) =>
      `<li class="gallery-item"><img src="${image.url}" alt="${image.alt}" class="gallery-img"></li>`
  )
  .join("");

galleryRef.insertAdjacentHTML("afterbegin", imgIntoLi);
console.log(galleryRef);

// 4



let counterValue = 0;
const valueRef = document.querySelector("#value");
const incrementRef = document.querySelector('[data-action="increment"]');
const decrementRef = document.querySelector('[data-action="decrement"]');

function updateValue() {
  valueRef.textContent = counterValue;
}

function increment() {
  counterValue += 1;
  updateValue();
}

function decrement() {
  counterValue -= 1;
  updateValue();
}

incrementRef.addEventListener("click", increment);
decrementRef.addEventListener("click", decrement);


