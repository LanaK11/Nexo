function checkBuild(){

let gpu =
parseInt(document.getElementById("gpu").value);

let cpu =
parseInt(document.getElementById("cpu").value);

let ram =
parseInt(document.getElementById("ram").value);

let psu =
parseInt(document.getElementById("psu").value);

let totalPower =
gpu + cpu + ram;

let powerText =
document.getElementById("power");

let overclockText =
document.getElementById("overclock");

let performanceText =
document.getElementById("performance");

/* PSU CHECK */

if(psu >= totalPower){

powerText.innerHTML =
"✅ Power Supply can handle the build.";

}else{

powerText.innerHTML =
"❌ Power Supply is too weak.";

}

/* OVERCLOCK */

if(psu >= totalPower + 150){

overclockText.innerHTML =
"🔥 Safe for overclocking.";

}else{

overclockText.innerHTML =
"⚠️ Not recommended for overclocking.";

}

/* PERFORMANCE */

if(gpu >= 450 && cpu >= 250){

performanceText.innerHTML =
"🚀 Ultra High-End Gaming Performance.";

}else if(gpu >= 320){

performanceText.innerHTML =
"🎮 Excellent 1440p Gaming Performance.";

}else{

performanceText.innerHTML =
"💻 Good Performance for Everyday Gaming.";

}

}
