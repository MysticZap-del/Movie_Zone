document.addEventListener('DOMContentLoaded', function () {
    const navbarCollapse = document.getElementById('navbarNav');
    const buttons = navbarCollapse.querySelectorAll('.btn');

    buttons.forEach(button => {
        button.addEventListener('click', function () {
            // Check if the navbar is currently open (on mobile)
            if (navbarCollapse.classList.contains('show')) {
                // Manually trigger the collapse event to hide the menu
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: false });
                bsCollapse.hide();
            }
        });
    });
});
// As of now, we are using the static data below.
const movies = [
  {
    id: 533535,
    title: "Deadpool & Wolverine",
    release_date: "2024-07-24",
    backdrop_path:
      "https://image.tmdb.org/t/p/original/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg",
    poster_path:
      "https://image.tmdb.org/t/p/original/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    category: "Action",
  },
  {
    id: 718821,
    title: "Twisters",
    release_date: "2024-07-10",
    backdrop_path:
      "https://image.tmdb.org/t/p/original/58D6ZAvOKxlHjyX9S8qNKSBE9Y.jpg",
    poster_path:
      "https://image.tmdb.org/t/p/original/pjnD08FlMAIXsfOLKQbvmO0f0MD.jpg",
    category: "Thriller",
  },
  {
    id: 1022789,
    title: "Inside Out 2",
    release_date: "2024-06-11",
    backdrop_path:
      "https://image.tmdb.org/t/p/original/stKGOm8UyhuLPR9sZLjs5AkmncA.jpg",
    poster_path:
      "https://image.tmdb.org/t/p/original/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
    category: "Animation",
  },
  {
    id: 519182,
    title: "Despicable Me 4",
    release_date: "2024-06-20",
    backdrop_path:
      "https://image.tmdb.org/t/p/original/lgkPzcOSnTvjeMnuFzozRO5HHw1.jpg",
    poster_path:
      "https://image.tmdb.org/t/p/original/wWba3TaojhK7NdycRhoQpsG0FaH.jpg",
    category: "Animation",
  },
  {
    id: 573435,
    title: "Bad Boys: Ride or Die",
    release_date: "2024-06-05",
    backdrop_path:
      "https://image.tmdb.org/t/p/original/3q01ACG0MWm0DekhvkPFCXyPZSu.jpg",
    poster_path:
      "https://image.tmdb.org/t/p/original/oGythE98MYleE6mZlGs5oBGkux1.jpg",
    category: "Action",
  },
  {
    id: 1160018,
    title: "Kill",
    release_date: "2024-07-03",
    backdrop_path:
      "https://image.tmdb.org/t/p/original/okVLmXL5y18dfN2R4ufMZEGaeCd.jpg",
    poster_path:
      "https://image.tmdb.org/t/p/original/m2zXTuNPkywdYLyWlVyJZW2QOJH.jpg",
    category: "Thriller",
  },
  {
    id: 762441,
    title: "A Quiet Place: Day One",
    release_date: "2024-06-26",
    backdrop_path:
      "https://image.tmdb.org/t/p/original/2RVcJbWFmICRDsVxRI8F5xRmRsK.jpg",
    poster_path:
      "https://image.tmdb.org/t/p/original/hU42CRk14JuPEdqZG3AWmagiPAP.jpg",
    category: "Horror",
  },
  {
    id: 831815,
    title: "Saving Bikini Bottom: The Sandy Cheeks Movie",
    release_date: "2024-08-01",
    backdrop_path:
      "https://image.tmdb.org/t/p/original/hdFIdXwS8FSN2wIsuotjW1mshI0.jpg",
    poster_path:
      "https://image.tmdb.org/t/p/original/30YnfZdMNIV7noWLdvmcJS0cbnQ.jpg",
    category: "Animation",
  },
  {
    id: 1079091,
    title: "It Ends with Us",
    release_date: "2024-08-07",
    backdrop_path:
      "https://image.tmdb.org/t/p/original/8yPSYhooj8nyBbmV3GVdLDwuE7e.jpg",
    poster_path:
      "https://image.tmdb.org/t/p/original/AjV6jFJ2YFIluYo4GQf13AA1tqu.jpg",
    category: "Drama",
  },
  {
    id: 945961,
    title: "Alien: Romulus",
    release_date: "2024-08-13",
    backdrop_path:
      "https://image.tmdb.org/t/p/original/9SSEUrSqhljBMzRe4aBTh17rUaC.jpg",
    poster_path:
      "https://image.tmdb.org/t/p/original/b33nnKl1GSFbao4l3fZDDqsMx0F.jpg",
    category: "Sci-Fi",
  },
];
// now accessing these items
let dom_container = document.querySelector(".dom_container");
// to make the buttons interactive we have to give them an id then use it to filter the data
let all = document.querySelector("#all");
let action = document.querySelector("#action");
let thriller = document.querySelector("#thriller");
let animation = document.querySelector("#animation");
let horror = document.querySelector("#horror");
let drama = document.querySelector("#drama");
let scifi = document.querySelector("#sci-fi");

all.addEventListener("click",()=>{
  // i want if the categor is action then show only action movies
  displayMovies(movies);

})

// use filter method to filter the data
// Below code is to filter the data based on category
action.addEventListener("click",() =>{
  let showActionMovies = movies.filter((movie) => {
    return movie.category === "Action";
  })
  displayMovies(showActionMovies);
})
thriller.addEventListener("click", () =>{
  let showThrillerMovies = movies.filter((movie) => {
    return movie.category === "Thriller";
  })
  displayMovies(showThrillerMovies);
})
animation.addEventListener("click",() => {
  let showActionMovies = movies.filter((movie) => {
    return movie.category === "Animation";
  })
  displayMovies(showActionMovies);
})
horror.addEventListener("click", () => {
  let showHorrorMovies = movies.filter((movie) => {
    return movie.category === "Horror";
  })
  displayMovies(showHorrorMovies);
})
drama.addEventListener("click", () =>{
  let showDramaMovies = movies.filter((movie) => {
    return movie.category === "Drama";
  })
  displayMovies(showDramaMovies);
})
scifi.addEventListener("click", () => {
  let showSciFiMOvies = movies.filter((movie) => {
    return movie.category === "Sci-Fi";
  })
  displayMovies(showSciFiMOvies);
})


// The below code is to fetch all the movies
// dom_container.innerHTML = movies.map((movie) => `
//    <div style = "max-width: 250px; margin:10px; border-radius:10px; box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19); text-align: center;">
//    <div style = "padding:10px;" class = "hover_effect">
//    <img src = ${movie.poster_path} class = "img"/>
//     <h5 style = "margin-top:10px;" class = "title">${movie.title}</h5>
//     <p style = "color: white;">${movie.release_date}</p>
//    </div>
//    </div>
// `)

let displayMovies = (movies) =>{
  dom_container.innerHTML = movies.map((movie) => `
   <div style = "max-width: 250px; margin:10px; border-radius:10px; box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19); text-align: center;">
   <div style = "padding:10px;" class = "hover_effect">
   <img src = ${movie.poster_path} class = "img"/>
    <h5 style = "margin-top:10px;" class = "title">${movie.title}</h5>
    <p style = "color: white;">${movie.release_date}</p>
   </div>
   </div>
`)
}
displayMovies(movies);



