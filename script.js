const weatherForm=document.querySelector(".weatherForm");

const cityInput=document.querySelector(".cityInput");

const card=document.querySelector(".card");

const apiKey="7ecf6c09cad102407ad4d5a141495e32";

weatherForm.addEventListener("submit" , async (event)=>{
    event.preventDefault();
    console.clear();
    const city=cityInput.value;
    if(city)
    {
        try{
            const weatherData= await getWeatherData(city);
            displayWeatherInfo(weatherData);
        }
        catch(error){
            console.error(error);
            displayError(error);
        }

    }
    else{
        displayError("please enter a city");

    }

})

async function getWeatherData(city){
        const apiURL=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
       
        const response= await fetch(apiURL);
       
        if(!response.ok){
           throw new Error("could not fetch data");
           
          

        }
        
            return await response.json();
        
       
   
   

}
function displayWeatherInfo(data){

  
    console.log(data);
    const {name: city,
           main:{temp,humidity},
           weather: [{description,id}]}=data;
         card.textContent="";
         card.style.display="flex";

         const cityDisplay=document.createElement("h1");
         cityDisplay.textContent=city;
         cityDisplay.classList.add("cityDisplay");
         card.appendChild(cityDisplay);


         const tempDisplay=document.createElement("p");
         tempDisplay.textContent=`${(temp-273.15).toFixed(1)}°C`;
         tempDisplay.classList.add("tempDisplay");
         card.appendChild(tempDisplay);

         const humDisplay=document.createElement("p");
         humDisplay.textContent=`Humidity ${humidity}%`;
         humDisplay.classList.add("humDisplay");
         card.appendChild(humDisplay);




         const desDisplay=document.createElement("p");
         desDisplay.textContent=description;
         desDisplay.classList.add("descDisplay");
         card.appendChild(desDisplay);


         const emoDisplay=document.createElement("p");
         emoDisplay.textContent=getWeatherEmoji(id);
         emoDisplay.classList.add("weatherEmoji");
         card.appendChild(emoDisplay);
        

         
   
}
function getWeatherEmoji(id){

    const weatherID=id;

    switch(true){
        case (weatherID>=200 && weatherID< 300):
            return '⛈️';
       
        case (weatherID>=300 && weatherID< 400):
            return '🌦️';

        case (weatherID>=500 && weatherID< 600):
            return '🌧️';
        
        case (weatherID>=600 && weatherID< 700):
            return '❄️';

        case (weatherID>=700 && weatherID< 800):
            return '🌫️';

        case (weatherID===800):
            return '🌞';

        case (weatherID>=801 && weatherID< 805):
            return '☁️';

        default:
            return '❓';
    }

}

function displayError(message){
    const errorDisplay=document.createElement("p");
    
    errorDisplay.textContent=message;
   
    errorDisplay.classList.add("errorDisplay");
    card.textContent="";
    
    
    card.style.display="flex";
    card.appendChild(errorDisplay);
   

}