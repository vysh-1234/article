const bookData = {
  book1: [
    {
      title: "Pride and Prejudice",
      date: "1813",
      shortDescription: "A romantic novel by Jane Austen that charts the emotional development of Elizabeth Bennet.",
      ispublished: true,
      img: "81mTGi9gs-L._UF1000,1000_QL80_.jpg",
      aboutUrl: "https://en.wikipedia.org/wiki/Pride_and_Prejudice"
    }
  ],
  book2: [
    {
      title: "The Hobbit",
      date: "1937",
      shortDescription: "J.R.R. Tolkien’s classic fantasy tale about Bilbo Baggins' adventurous quest.",
      ispublished: true,
      img: "images.jpg",
      aboutUrl: "https://en.wikipedia.org/wiki/The_Hobbit"
    },
    {
      title: "1984",
      date: "1949",
      shortDescription: "George Orwell’s dystopian novel about a totalitarian regime and surveillance state.",
      ispublished: false,
      img: "1984first.jpg",
      aboutUrl: "https://en.wikipedia.org/wiki/Nineteen_Eighty-Four"
    }
  ],
  book3: [
    {
      title: "To Kill a Mockingbird",
      date: "1960",
      shortDescription: "Harper Lee’s novel about racial injustice in the Deep South.",
      ispublished: true,
      img: "To_Kill_a_Mockingbird_(first_edition_cover).jpg",
      aboutUrl: "https://en.wikipedia.org/wiki/To_Kill_a_Mockingbird"
    },
    {
      title: "The Great Gatsby",
      date: "1925",
      shortDescription: "F. Scott Fitzgerald’s novel set in the Roaring Twenties, exploring wealth and the American Dream.",
      ispublished: false,
      img: "TheGreatGatsby_1925jacket.jpeg",
      aboutUrl: "https://en.wikipedia.org/wiki/The_Great_Gatsby"
    }
  ]
};

function createBookCard(book) {
  const card = document.createElement('div');
  card.className = 'book-card';

  const img = document.createElement('img');
  img.src = book.img || 'https://via.placeholder.com/140x200?text=No+Cover';
  img.alt = book.title;

  const title = document.createElement('div');
  title.className = 'book-title';
  title.textContent = book.title;

  const date = document.createElement('div');
  date.className = 'book-date';
  date.textContent = `Published: ${book.date}`;

  const desc = document.createElement('div');
  desc.className = 'book-desc';
  desc.textContent = book.shortDescription;

  card.appendChild(img);
  card.appendChild(title);
  card.appendChild(date);
  card.appendChild(desc);

  return card;
}

Object.keys(bookData).forEach(tailId => {
  const tail = document.getElementById(tailId);
  const publishedBook = bookData[tailId].find(book => book.ispublished);
  if (publishedBook) {
    const card = createBookCard(publishedBook);
    tail.appendChild(card);

    const arrow = document.createElement('a');
    arrow.href = publishedBook.aboutUrl || '#';
    arrow.target = '_blank';
    arrow.rel = 'noopener noreferrer';
    arrow.className = 'arrow-button';
    arrow.innerHTML = '→';
    arrow.title = `More about "${publishedBook.title}"`;

    tail.appendChild(arrow);
  } else {
    tail.textContent = "No published books available.";
  }
});

// Modals
const orderModal = document.getElementById("orderModal");
const loginModal = document.getElementById("loginModal");
const orderBtn = document.getElementById("orderBtn");
const loginBtn = document.getElementById("loginBtn");
const closeBtns = document.querySelectorAll(".close");

orderBtn.onclick = () => orderModal.style.display = "block";
loginBtn.onclick = () => loginModal.style.display = "block";

closeBtns.forEach(btn => {
  btn.onclick = () => {
    orderModal.style.display = "none";
    loginModal.style.display = "none";
  }
});

window.onclick = function(event) {
  if (event.target === orderModal) orderModal.style.display = "none";
  if (event.target === loginModal) loginModal.style.display = "none";
}

document.getElementById("orderForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Order placed successfully!");
  orderModal.style.display = "none";
  this.reset();
});

document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Login successful!");
  loginModal.style.display = "none";
  this.reset();
});
