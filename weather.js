
const city=document.querySelector("#searchbox");
const btn=document.querySelector("button");
const info = document.querySelector(".allfunction3");



btn.addEventListener('click',async () => {
    console.log("getting data pls wait.........");
    info.innerText = "Loading Data Please Wait"
    if (city.value=== ""){
         return info.innerText="Pls Enter Your city"
    }
    try{
    let response = await fetch (`https://api.openweathermap.org/data/2.5/weather?q=${city.value}&appid=7fe13153f008a05ac309bbc7dbcdb16a&units=metric`);
    console.log(response);
     if ( response.status=== 404 ){
        return  info.innerText ="city not found";
        
    }

    else if ( response.status=== 400 ){
        return info.innerText ="pls enter your city name to search";
        
    }
    else if (response.status === 401) {return info.innerText = "Invalid API key"}

   else if (response.ok === false ){
  return   info.innerText = "handle failed response"


   } 



    let data = await response.json();
    console.log(data.name);

   
    console.log(data.main);
     console.log(data.weather);
     console.log(data.wind);


info.innerText = `City: ${data.name}
🌡️ Temperature: ${data.main.temp}°C
💧 Humidity: ${data.main.humidity}%
☁️ Weather: ${data.weather[0].description}
💨 Wind: ${data.wind.speed} m/s`;}catch(networkError){
    
    console.log(networkError.message);
info.innerText = "Unable to connect. Please check your internet." }



    //   info.innerText ="City:" + data.name +"\n" 
    //                   "Temperature: " + data.main.temp+ "\n"

    //                  "Humidity: " +data.main.humidity  +"\n"
    //                  "Weather:" +data.weather[0].description+"\n"
    //                  "Wind:" +data.wind.speed
   
                     
    
});