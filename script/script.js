window.addEventListener("mousemove", e => {
  document.documentElement.style.setProperty("--x", e.clientX + "px");
  document.documentElement.style.setProperty("--y", e.clientY + "px");
});


document.addEventListener("DOMContentLoaded", () => {
  const select1 = document.querySelector(".select1");
  const select2 = document.querySelector(".select2");
  const select3 = document.querySelector(".select3");

  const aside1 = document.querySelector(".aside1");
  const aside2 = document.querySelector(".aside2");
  const aside3 = document.querySelector(".aside3");

  function showAside(activeAside) {
  aside1.classList.remove("aside-visible");
  aside2.classList.remove("aside-visible");
  aside3.classList.remove("aside-visible");

  activeAside.classList.add("aside-visible");
}

showAside(aside1);

  select1.addEventListener("mouseenter", () => {
    showAside(aside1);
  });

  select2.addEventListener("mouseenter", () => {
    showAside(aside2);
  });

  select3.addEventListener("mouseenter", () => {
    showAside(aside3);
  });
});

function vaEtVient(){
		if(document.getElementById('invisible').style.display == 'none'){
      document.getElementById('invisible').style.display = 'block';
      }
      else {
      document.getElementById('invisible').style.display = 'none';
		}
}

/* ############################################################### */


const text = document.getElementById("salle_classe_1");
const box = document.getElementById("salle_1");

text.addEventListener("click", () => {
  localStorage.setItem("showDiv", "true");
  if (localStorage.getItem("showDiv") === "true") {
  box.classList.remove("hidden1");
  } else {
    box.style.display = "none";
  }
});
