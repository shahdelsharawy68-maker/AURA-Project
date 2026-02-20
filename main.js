
const modal = document.getElementById("customModal");
const closeBtn = modal.querySelector(".close");

const buttons = document.querySelectorAll(".card-body .btn");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;
    const type = btn.dataset.type;
    const strength = btn.dataset.strength;
    const price = btn.dataset.price;

    document.getElementById("modalName").textContent = name;
    document.getElementById("modalType").textContent = type;
    document.getElementById("modalStrength").textContent = strength;
    document.getElementById("modalPrice").textContent = price;


    modal.classList.add("show");
  });
});

closeBtn.addEventListener("click", () => modal.classList.remove("show"));

window.addEventListener("click", e => {
  if(e.target === modal) modal.classList.remove("show");
});

$(document).ready(function() {

  $(".filter-btn").click(function() {
    const filter = $(this).data("filter"); 

    if(filter === "all") {
      $(".card").show();
    } else {
      $(".card").each(function() {
        if($(this).data("type") === filter) {
          $(this).show();
        } else {
          $(this).hide();
        }
      });
    }

    $(".filter-btn").removeClass("active");
    $(this).addClass("active");
  });

});


const hearts = document.querySelectorAll(".favourite i");

hearts.forEach(heart => {
  heart.addEventListener("click", (e) => {
    e.stopPropagation(); 
    heart.classList.toggle("fa-solid");  
    heart.classList.toggle("fa-regular"); 
    heart.style.color = heart.classList.contains("fa-solid") ? "#e91e63" : "#fff";
  });
});