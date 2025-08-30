const BASE_URL = "https://api.nasa.gov/planetary/apod";
const API_KEY = "w5BkhdQwPO8OcTeQS4f2QzakaJghnTq1DQ6zrmkd";
const dateElement = document.getElementById('date');
const next = document.getElementById('next');
const previous = document.getElementById('previous');
const detail = document.getElementById('detail');
const mainElement = document.querySelector('.main');
const description = document.querySelector('.description');
let data = {};

const currentDate = new Date();

// to fetch data
async function fetchAPOD(currentDate) {

    currentDate = dateFormat(currentDate);
    const todaydate = dateFormat(new Date());

    if ( currentDate === todaydate ){
        next.style.display = 'none';
    }
    else {
        next.style.display = 'block';
    }

    const url = `${BASE_URL}?api_key=${API_KEY}&date=${currentDate}`;
    try {
        const response = await fetch(url);
        if ( !response.ok ){
            throw new alert("Could not fetch data");
        }
        data = await response.json();
    }
    catch (error) {
        console.error("Error fetching APOD data:", error); // Log the error
    }
    console.log(data);
    console.log(data.url);
    if ( data.url === undefined ){
        document.body.style.backgroundImage = 'url("error.png")';
    }
    else {
        document.body.style.backgroundImage = `url('${data.url}')`;
    }
    dateElement.textContent = data.date;
}

// to format date to get type of date we want
function dateFormat(date){
    return date.toISOString().split('T')[0];
}

fetchAPOD(currentDate);

next.addEventListener('click', () => {
    currentDate.setDate(currentDate.getDate() + 1);
    fetchAPOD(currentDate);
});

previous.addEventListener('click', () => {
    currentDate.setDate(currentDate.getDate() - 1);
    fetchAPOD(currentDate);
});


detail.addEventListener('click', () => {
    mainElement.style.display = 'none';
    description.style.display = 'none';

    document.getElementById('des').textContent = data.explanation;
    document.querySelector('.show_description').style.display = 'flex';

    const closeBtn = document.createElement('button');
    closeBtn.textContent = 'Close';
    closeBtn.id = 'close_btn';
    document.body.appendChild(closeBtn);

    closeBtn.addEventListener('click', () => {
        mainElement.style.display = 'flex';
        description.style.display = 'block';
        document.querySelector('.show_description').style.display = 'none';
        closeBtn.remove();
    });
});
