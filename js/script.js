// js/script.js
const startContainer = document.getElementById('start-container');
const photoboothContainer = document.getElementById('photobooth-container');
const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const captureBtn = document.getElementById('capture-btn');

let streamRef = null;
let currentFilter = 'none';
let flipped = false;

function start(){
  startContainer.style.display = 'none';
  photoboothContainer.style.display = 'block';
  initCamera();
}

// Start camera
function initCamera(){
  navigator.mediaDevices.getUserMedia({video: true})
    .then(stream => {
      streamRef = stream;
      video.srcObject = stream;
    })
    .catch(err => {
      alert("Không thể mở camera: " + err);
      console.error(err);
    });
}

/* FILTER BUTTONS */
function setActiveButton(btn){
  document.querySelectorAll('.filter-buttons button').forEach(b => b.classList.remove('active'));
  if(btn) btn.classList.add('active');
}

document.getElementById('filter-normal').addEventListener('click', function(){ currentFilter='none'; video.style.filter='none'; setActiveButton(this);});
document.getElementById('filter-brighten').addEventListener('click', function(){ currentFilter='brightness(1.35)'; video.style.filter=currentFilter; setActiveButton(this);});
document.getElementById('filter-pink').addEventListener('click', function(){ currentFilter='contrast(1.05) saturate(1.2) hue-rotate(300deg)'; video.style.filter=currentFilter; setActiveButton(this);});
document.getElementById('filter-sepia').addEventListener('click', function(){ currentFilter='sepia(1)'; video.style.filter=currentFilter; setActiveButton(this);});
document.getElementById('filter-blackwhite').addEventListener('click', function(){ currentFilter='grayscale(1)'; video.style.filter=currentFilter; setActiveButton(this);});
document.getElementById('flipButton').addEventListener('click', function(){
  flipped = !flipped;
  video.style.transform = flipped ? 'scaleX(-1)' : 'scaleX(1)';
});

/* CAPTURE */
captureBtn.addEventListener('click', () => {
  // set canvas to video resolution
  canvas.width = video.videoWidth || 640;
  canvas.height = video.videoHeight || 480;
  const ctx = canvas.getContext('2d');

  // apply same filter to canvas drawing
  ctx.filter = currentFilter || 'none';

  // if flipped, flip on canvas so saved image is mirrored like preview
  if(flipped){
    ctx.translate(canvas.width, 0);
    ctx.scale(-1,1);
  }

  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  // Reset transform for safety
  if(flipped){ ctx.setTransform(1,0,0,1,0,0); }

  // Save dataURL to localStorage for photo.html
  const dataURL = canvas.toDataURL('image/png');
  localStorage.setItem('photobooth_capture', dataURL);

  // Redirect to photo.html
  window.location.href = 'photo.html';
});
