const imageInput = document.getElementById("imageInput");
const videoInput = document.getElementById("videoInput");
const generateBtn = document.getElementById("generateBtn");
const statusText = document.getElementById("status");
const resultVideo = document.getElementById("resultVideo");

generateBtn.addEventListener("click", async()=>{

  const image = imageInput.files[0];
  const video = videoInput.files[0];

  if(!image || !video){
    alert("Upload file dulu");
    return;
  }

  statusText.innerHTML = "Generating...";

  const formData = new FormData();

  formData.append("image", image);
  formData.append("video", video);

  const response = await fetch("BACKEND_URL/generate",{
    method:"POST",
    body:formData
  });

  const data = await response.json();

  if(data.video){

    resultVideo.src = data.video;

    statusText.innerHTML = "Berhasil";

  }else{
    statusText.innerHTML = "Gagal";
  }

});