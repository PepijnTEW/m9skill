const BFLY_IMG = document.getElementById("bfly");
const BONSAI_IMG = document.getElementById("bonsai");
const LCAMOU_IMG = document.getElementById("lcamou");
const THEHIVE_IMG = document.getElementById("thehive");

function hover(img, name) {
  img.addEventListener("mouseenter", () => {
    img.style.opacity = 0;
    setTimeout(() => {
      img.src = "./assets/" + name + "-inside.jpg";
      img.style.opacity = 1;
    }, 150);
  });
  img.addEventListener("mouseleave", () => {
    img.style.opacity = 0;
    setTimeout(() => {
      img.src = "./assets/" + name + "-outside.jpg";
      img.style.opacity = 1;
    }, 150);
  });
}

hover(BFLY_IMG, "bfly");
hover(BONSAI_IMG, "bonsai");
hover(LCAMOU_IMG, "lcamou");
hover(THEHIVE_IMG, "thehive");
