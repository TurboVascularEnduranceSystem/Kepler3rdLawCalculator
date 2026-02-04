const PI=3.1415;
const G=6.67743e-11;

function calculatePlanetaryMotion(){
    let massOfStar=parseFloat(document.getElementById("input-massofstar").value);
    let radius=parseFloat(document.getElementById("input-radius").value);
    let planetaryMotion=(((4*(PI**2))*(radius**3))/(G*massOfStar))*(1/2)
    let output=`The time will take ${planetaryMotion} `;
    document.getElementById("result-planetaryMotion").innerText=output;
}
