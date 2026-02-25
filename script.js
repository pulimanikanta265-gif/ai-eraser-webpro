const upload = document.getElementById("upload");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
let imgData;

upload.onchange = (e) => {
const file = e.target.files[0];
const reader = new FileReader();
reader.onload = function(event){
imgData = event.target.result;
const img = new Image();
img.onload = function(){
canvas.width = img.width;
canvas.height = img.height;
ctx.drawImage(img,0,0);
};
img.src = imgData;
};
reader.readAsDataURL(file);
};

const API_KEY = "PASTE_YOUR_HUGGINGFACE_TOKEN_HERE";

async function callAI(model){
const res = await fetch(
`https://api-inference.huggingface.co/models/${model}`,
{
method:"POST",
headers:{
Authorization:`Bearer ${API_KEY}`,
"Content-Type":"application/json"
},
body:JSON.stringify({inputs:imgData})
}
);

if(!res.ok){
alert("AI error or limit reached");
return;
}

const blob = await res.blob();
const newImg = new Image();
newImg.onload = function(){
canvas.width = newImg.width;
canvas.height = newImg.height;
ctx.drawImage(newImg,0,0);
};
newImg.src = URL.createObjectURL(blob);
}

function enhance4x(){
callAI("stabilityai/stable-diffusion-x4-upscaler");
}
function removeObject(){
callAI("akhaliq/lama");
}
function removeBG(){
callAI("briaai/RMBG-1.4");
}
function enhanceFace(){
callAI("TencentARC/GFPGAN");
}