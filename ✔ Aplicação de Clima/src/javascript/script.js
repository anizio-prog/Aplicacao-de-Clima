document.querySelector('#search').addEventListener('submit', async (event) => {
	event.preventDefault();
	
	const cityName = document.querySelector('#city_name').value;
	
	if (!cityName) {
		return showAlert('Você precisa digitar o nome de uma cidade...');
	};
	
	const apiKey = `b01af15a6017c51c38852649e4363af3`;
	const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}&appid=${apiKey}&units=metric&lang=pt_br`;
	
	const result = await fetch(apiUrl);
	const json = await result.json();
	
	if (json.cod === 200) {
		showInfo({
			city: json.name,
			country: json.sys.country,
			temp: json.main.temp,
			tempMax: json.main.temp_max,
			tempMin: json.main.temp_min,
			description: json.weather[0].description,
			tempIcon: json.weather[0].icon,
			windSpeed: json.wind.speed,
			humidity: json.main.humidity
		});
	} else {
		showAlert(`Não foi possivel localizar...

		<img src="src/images/404.svg"/>`);
	}
});

function showInfo(json) {
	showAlert('');
	
	document.querySelector('#weather').classList.add('show');
	
	document.querySelector('#title').innerHTML = `${json.city}, ${json.country}`;
	
	document.querySelector('#temp_value').innerHTML = `${json.temp.toFixed(1).toString().replace('.',',')} <sup>Cº</sup>`;
	document.querySelector('#temp_description').innerHTML = `${json.description}`;
	document.querySelector('#temp_img').setAttribute('src', `https://openweathermap.org/img/wn/${json.tempIcon}@2x.png`);
	
	document.querySelector('#temp_max').innerHTML = `${json.tempMax.toFixed(1).toString().replace('.',',')} <sup>Cº</sup>`;
	document.querySelector('#temp_min').innerHTML = `${json.tempMin.toFixed(1).toString().replace('.',',')} <sup>Cº</sup>`;
	document.querySelector('#temp_humidity').innerHTML = `${json.humidity}%`;
	document.querySelector('#temp_wind').innerHTML = `${json.windSpeed.toFixed(1)}Km/h`;
};

function showAlert(msg) {
	document.querySelector('#alert').innerHTML = msg;
};