const mainDiv=document.getElementById('main')
const movieName=document.getElementById('movieName')
const button=document.getElementById('btn')
button.addEventListener("click",fetchData)
movieName.addEventListener('input',fetchData)

function fetchData(){
    const url=`http://www.omdbapi.com/?s=${movieName.value}&apikey=1fff78f8`
    fetch(url)
    .then((res)=>res.json())
    .then ((data)=>displayData(data))
    .catch((err) =>{console.log(err)})
}
function displayData(data){
    console.log(data)
    mainDiv.textContent=""
    data.Search.forEach((p) => {
        const movieDiv=document.createElement('div')
        movieDiv.classList.add('makeOver')
        const movieImage=document.createElement('img')
        movieImage.src=p.Poster
        movieImage.alt=p.Title
        const movieTitle=document.createElement('h2')
        movieTitle.textContent=p.Title
        const movieYear=document.createElement('h3')
        movieYear.textContent=p.Year
        movieDiv.append(movieImage,movieTitle,movieYear)
        mainDiv.appendChild(movieDiv)
    });
}