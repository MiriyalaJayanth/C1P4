function detectDevice() {
  const deviceType = document.getElementById("deviceType");
  const featureList = document.getElementById("featureList");

  featureList.innerHTML = "";

  if (window.innerWidth < 768) {
    deviceType.textContent = "You are using a mobile device.";
    featureList.innerHTML = `
      <div class="feature">Mobile Feature 1</div>
      <div class="feature">Mobile Feature 2</div>
    `;
  } 
  else if (window.innerWidth < 1024) {
    deviceType.textContent = "You are using a tablet.";
    featureList.innerHTML = `
      <div class="feature">Tablet Feature 1</div>
      <div class="feature">Tablet Feature 2</div>
      <div class="feature">Tablet Feature 3</div>
    `;
  } 
  else {
    deviceType.textContent = "You are using a desktop.";
    featureList.innerHTML = `
      <div class="feature">Desktop Feature 1</div>
      <div class="feature">Desktop Feature 2</div>
      <div class="feature">Desktop Feature 3</div>
      <div class="feature">Desktop Feature 4</div>
    `;
  }
}

window.onload = detectDevice;
window.onresize = detectDevice;