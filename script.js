const searchInp = document.querySelector('#inputBox');
const searchBtn = document.querySelector('#searchBtn');
const weatherContainer = document.querySelector('#weatherContainer');

const apiKey = '0c80b2b56f1943ada19100744230103';

function getLocalIcon(conditionText) {
    const text = conditionText.toLowerCase();
    if (text.includes('mist')) return 'images/animated/cloudy-day-1.svg';
    if (text.includes('patchy rain nearby')) return 'images/animated/rainy-2.svg';
    if (text.includes('Partly cloudy')) return 'images/animated/cloudy-day-1.svg';
    if (text.includes('snow')) return 'images/animated/snowy-6.svg';
    if (text.includes('sun')) return 'images/animated/day.svg';
    if (text.includes('night')) return 'images/animated/night.svg';
    // Default icon
    return 'images/animated/cloudy-day-1.svg';
}

const fetcWeather = async (query) => {

    try {
        const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${query}&aqi=no`);
        const data = await response.json();
        console.log(data);
        const current = data.current;
        const location = data.location;

        if (data.error) {
            weatherContainer.innerHTML = `<h2 class="text-2xl font-semibold text-red-600">${data.error.message}</h2>`
            return;
        }

        const iconSrc = getLocalIcon(current.condition.text);

        weatherContainer.innerHTML = `
            <div class="flex justify-between gap-4 border-2 border-green-600 p-4 rounded-md m-4">
                <div class='flex flex-col gap-2'>
                   <img src="${iconSrc}" class='w-[200px] h-[200px]'>
                   <h2 class="text-xl font-semibold text-green-600">${location.name}</></h2>
                </div>
                <div class="flex flex-col justify-center gap-4 bg-gray-200 p-4 rounded-md">
                    <h2 class="text-2xl font-semibold">Temperature:${current.temp_c}°C</></h2>
                    <h2 class="text-2xl font-semibold"> Feels Like:${current.feelslike_c}°C</h2>
                    <h2 class="text-2xl font-semibold">Humidity:${current.humidity}</span></h2>
                </div>
            </div>
        `
    } catch (error) {
        console.log(error);
    }
}

searchBtn.addEventListener('click', () => {
    if (searchInp.value === '') {
        weatherContainer.innerHTML = `<h2 class="text-2xl font-semibold text-red-600">Please enter your location</h2>`
        return;
    }
    fetcWeather(searchInp.value);
})

searchInp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        fetcWeather(searchInp.value);
    }
})