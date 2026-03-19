function upDate(previewPic) {
  console.log("Mouse over or focus event triggered");
  console.log("Alt text:", previewPic.alt);
  console.log("Image source:", previewPic.src);

  const imageDiv = document.getElementById("image");
  imageDiv.innerHTML = previewPic.alt;
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
  const imageDiv = document.getElementById("image");
  imageDiv.innerHTML = "Hover over an image below to display here.";
  imageDiv.style.backgroundImage = "url('')";
}

function addTabFocus() {
  console.log("Page loaded and addTabFocus triggered");

  let images = document.querySelectorAll(".gallery img");

  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}