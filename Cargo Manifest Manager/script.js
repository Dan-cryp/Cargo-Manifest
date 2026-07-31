const manifests = [];

function normalizeUnits(manifest) {
  if(manifest.unit === "kg"){
    return {
     ...manifest,
     unit:"kg"
    };
  }else if(manifest.unit === "lb"){
     return{
       ...manifest,
       weight: manifest.weight * 0.45,
       unit: "kg"
     }
  }
}
function validateManifest(manifest) {
  let errors ={};
  if(manifest.containerId === undefined){
    errors.containerId = "Container ID is required.";
  }else if(manifest.containerId >= 1 && Number.isInteger(manifest.containerId)){
    
  } else if(manifest.containerId === null) {
    errors.containerId = "Invalid";
    }else {
    errors.containerId = "Container ID must be a positive whole number.";
  };
  if(manifest.destination === undefined) {
    errors.destination = "Destination is required.";
  } else if(typeof manifest.destination === "string"){

     if(manifest.destination.trim() === "") {
     errors.destination = "Invalid";
     }
  }else {
    errors.destination = "Destination can not be empty."
  }
if(manifest.weight === undefined){
  errors.weight = "Weight can not be empty";
}else if(typeof manifest.weight === "number" && Number.isFinite(manifest.weight) && manifest.weight >= 1 ){
} else {
  errors.weight = "Weight must be a valid number";
};
if(manifest.unit === undefined) {
  errors.unit = "Select a Unit";
}else if(manifest.unit === "kg" || manifest.unit === "lb"){
}
else {
  errors.unit = "Unit must be kg or lb";
};
if(manifest.hazmat === undefined){
  errors.hazmat = "Please specify wether the cargo is hazadious.";
}else if(typeof manifest.hazmat === "boolean"){
}else {
  errors.hazmat = "Invalid";
}
return errors

};

function processManifest(manifest) {
 const errors = validateManifest(manifest);
 const normalized = normalizeUnits(manifest)
  if(Object.keys(errors).length === 0){
    console.log("Validation success: " + manifest.containerId);
    console.log("Total weight: " + normalized.weight + " kg");
    output.textContent =
    `🚢 Cargo Ready for Shipment!
    Container ID: ${manifest.containerId}
    Destination: ${manifest.destination}
    Weight: ${normalized.weight}
    Unit: ${normalized.unit}
    Hazmat: ${manifest.hazmat ? "Yes" : "No"}`;


  }else {
    console.log("Validation error: " + manifest.containerId);
    console.log(errors);
    //output.textContent = 
    //`⚠️ Validation Failed
   // ${JSON.stringify(errors, null, 2)}`

   let message = "⚠️ Validation Failed!\n\n";

for (const key of Object.keys(errors)) {
    message += `${key}: ${errors[key]}\n`;
}

output.textContent = message;
  }
 return Object.keys(errors).length === 0;
}

const manifestList = document.getElementById("manifestList");
const output = document.getElementById("output");
const manifestForm = document.getElementById("manifestForm");

function displayManifests() {
    manifestList.innerHTML = "";

    for (const manifest of manifests) {
        const card = document.createElement("div");

        card.textContent = `Container ID: ${manifest.containerId}
Destination: ${manifest.destination}
Weight: ${manifest.weight} ${manifest.unit}
Hazmat: ${manifest.hazmat ? "Yes" : "No"}`;

        manifestList.appendChild(card);
    }
}

manifestForm.addEventListener("submit",function(event) {
 event.preventDefault();

 output.textContent = "Processing manifest...";

const containerId = Number(document.getElementById("containerId").value);
const destination = document.getElementById("destination").value;
const weight = Number(document.getElementById("weight").value);
const unit = document.getElementById("unit").value;
const hazmat = document.getElementById("hazmat").value === "true";


const manifest = {
    containerId,
    destination,
    weight,
    unit,
    hazmat
}
const isValid = processManifest(manifest);

if (isValid) {
    manifests.push(manifest);
    displayManifests();
}
manifestForm.reset();
});
