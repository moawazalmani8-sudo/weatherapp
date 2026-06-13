// var marks = 
// if (marks >=90){
//     document.writeln("A+")
// }
// else if (marks>=80){
//     document.writeln("A")
// }
// else if (marks>=70){
//     document.writeln("B")
// }
// else if (marks>=60){
//     document.writeln("C")
// }
// else (marks<60)
//     {
//     document.writeln("FAIL")
//}

function getweather(){
    let city=document.getElementById("city").value;
    console.log(city);
    let apikey = "1b41a9f7d46797da296cbdd5c259a90c";
    let URL=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;
    fetch (URL)
    .then(Response => Response.json())
    .then(data => {
        let temp = data.main.temp;
        let name =data.name;
        let condition= data.weather[0].main;
        document.getElementById("weatherResult").innerHTML=
        `<h2>${name}</h2>
        <p>temperature: ${temp}</p>
       <p>Condition:${condition}</p>`;
    }

    );

}