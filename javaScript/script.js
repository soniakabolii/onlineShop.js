//          intro           \\

const intro = document.querySelector(".intro");

window.addEventListener("load", function () {
  this.setTimeout(() => {
    intro.style.top = "-100vh";
  }, 2000);
});



//         menu       \\

function myFunction() {
  document.getElementById("myDropdown").classList.toggle("show");
}



//       search     \\
function filterFunction() {
  const input = document.getElementById("myInput");
  const filter = input.value.toUpperCase();
  const div = document.getElementById("myDropdown");
  const a = div.getElementsByTagName("a");
  
  for (let i = 0; i < a.length; i++) {
    txtValue = a[i].textContent || a[i].innerText;
    if (txtValue.toUpperCase().indexOf(filter) > -1) {
      a[i].style.display = "";
    } else {
      a[i].style.display = "none";
    }
  }
}



//          login        \\

// let user=document.getElementById("user");
// user.addEventListener("click", function(){
//   alert("welcome")
// })

let modal = document.getElementById("login-form");
let user = document.getElementById("user");
let finnish = document.getElementById("finnish");

user.onclick = function () {
  modal.style.display = "block";
};

finnish.addEventListener("click", function () {
  modal.style.display = "none";
  let inp = document.getElementById("inp").value;
  alert("Have Good Shopping Dear " + inp);
});



//         slider         \\
var slideIndex = 1;

function show(num) {
  var slide = document.getElementsByClassName("slides");
  var dots = document.getElementsByClassName("dot");
  var i;

  if (num > slide.length) {
    slideIndex = 1;
  }

  if (num < 1) {
    slideIndex = slide.length;
  }

  for (i = 0; i < slide.length; i++) {
    slide[i].style.display = "none";
  }
  slide[slideIndex - 1].style.display = "block";

  for (i = 0; i < dots.length; i++) {
    dots[i].classList.remove("color-dot");
  }
  dots[slideIndex - 1].classList.add("color-dot");
}

show(slideIndex);

function plusIndex(num) {
  show((slideIndex += num));
}

function dotSlide(num) {
  show((slideIndex = num));
}




//             bag change              \\

  let image1=document.getElementById("imgs1");

  image1.addEventListener("mouseover" , function(){
    image1.src="bagsourc/louis.png"
  })

  image1.addEventListener("mouseleave" , function(){
    image1.src="bags/louis-vuitton-montsouris-mini--M11199_PM2_Front view.jpg"
  })

  // 

  let image2 =document.getElementById("imgs2");
  
  image2.addEventListener("mouseover" , function(){
    image2.src="bagsourc/louis-vuitton.png"
  })

  image2.addEventListener("mouseleave" , function(){
    image2.src="bags/louis-vuitton-nano-innnnnM83298_PM2_Front view.jpg"
  })

  // 
  
  let image3 =document.getElementById("imgs3");
  
  image3.addEventListener("mouseover" , function(){
    image3.src="bagsourc/neonoe.png"
  })

  image3.addEventListener("mouseleave" , function(){
    image3.src="bags/ff_Front view.jpg"
  })

  // 

  let image4 =document.getElementById("imgs4");
  
  image4.addEventListener("mouseover" , function(){
    image4.src="bagsourc/wallet.png"
  })

  image4.addEventListener("mouseleave" , function(){
    image4.src="bags/louis-vuitton-babylone-tote-pm--M11394_PM2_Front view.jpg"
  })





//        gallery open          \\

const imgbox = document.querySelector(".img-open");

imgbox.addEventListener("click", function () {
  imgbox.classList.toggle("active-pic");
});

const imgbox2 = document.querySelector(".img-open2");

imgbox2.addEventListener("click", function () {
  imgbox2.classList.toggle("active-pic");
});

const imgbox3 = document.querySelector(".img-open3");

imgbox3.addEventListener("click", function () {
  imgbox3.classList.toggle("active-pic");
});




//      change sourc img      \\

const hoverBox = document.querySelector(".hover-box");

hoverBox.addEventListener("mouseover", () => {
  hoverBox.classList.add("hover");
});

hoverBox.addEventListener("mouseout", () => {
  hoverBox.classList.remove("hover");
});



//           \\

let parents= document.querySelectorAll(".parent")
parents.forEach(parent =>{
    parent.addEventListener("mouseover", ()=>{
        removeActiveClass()
        parent.classList.toggle("active")
    })
})

function removeActiveClass(){
    parents.forEach(parent =>{
        parent.classList.remove("active")
    })
}

//        people opinion        \\

// const sliderr = document.querySelector(".people-slider").children;
// const indicator = document.querySelector(".slider-indicator").children;

// for (let i = 0; i < indicator.length; i++) {
//   indicator[i].addEventListener("click", function () {
//     for (let j = 0; j > indicator.length; j++) {
//       indicator[j].classList.remove('active-opnion');
//     }
//     this.classList.add('active-opnion');

//     for(z=0 ; z>sliderr.length;z++){
//       sliderr[z].classList.remove('active-opnion')
//     }


//   });
// }

// let slidindex= 1;

// function showtext(o){
//   var slid=document.getElementsByClassName("slid");
//   var pers=document.getElementsByClassName("pers");
//   var i;

//   for(i=0 ; i<slid.length ; i++){
//     slid[i].style.display="none"
//   }
//   slid[slidindex - 1].style.display="none"
// }

// function persslid(o){
//   showtext(slidindex += o)

// }

// const thumbnails = document.querySelectorAll('.pers');

// thumbnails.forEach(thumbnail => {
//   thumbnail.addEventListener('click', function() {
//       const selectedId = this.dataset.id;

//       const infoDivs = document.querySelectorAll('.slid');
//       infoDivs.forEach(div => {
//           div.style.display = 'none';
//       });

//       const selectedDiv = document.getElementById(slid${selectedId});
//       if (selectedDiv) { // Check if selectedDiv exists
//           selectedDiv.style.display = 'block';
//       }
//   });
// });

document.getElementById("pers1").onclick = function() {
  var myDiv = document.getElementById("info1");
  myDiv.style.display = "block"; 

  var myDiv = document.getElementById("info2");
  myDiv.style.display = "none";

  var myDiv = document.getElementById("info3");
  myDiv.style.display = "none";
};

document.getElementById("pers2").onclick = function() {
  var myDiv = document.getElementById("info2");
  myDiv.style.display = "block"; 

  var myDiv = document.getElementById("info1");
  myDiv.style.display = "none";

  var myDiv = document.getElementById("info3");
  myDiv.style.display = "none";
};

document.getElementById("pers3").onclick = function() {
  var myDiv = document.getElementById("info3");
  myDiv.style.display = "block"; 

  var myDiv = document.getElementById("info1");
  myDiv.style.display = "none";

  var myDiv = document.getElementById("info2");
  myDiv.style.display = "none"
};

//          information         \\

  const open=document.querySelector('#open');
  const modalContainer=document.querySelector('.modal-container');
  const close=document.querySelector('#close')

  open.addEventListener('click' , function(){
    modalContainer.classList.add('showw');
  })

  close.addEventListener('click',function(){
    modalContainer.classList.remove('showw')
  })



  //          else sell         \\

  function openModal() {
    document.getElementById("myModal").style.display = "block";
  }

  function closeModal() {
    document.getElementById("myModal").style.display = "none";
  }
  
  var slideIndex = 1;
  showSlides(slideIndex);
  
  function plusSlides(n) {
    showSlides(slideIndex += n);
  }

  function currentSlide(n) {
    showSlides(slideIndex = n);
  }
  
  function showSlides(n) {
    var i;
    var slides = document.getElementsByClassName("mySlides");
    var dots = document.getElementsByClassName("demo");
    var captionText = document.getElementById("caption");
    if (n > slides.length) {slideIndex = 1}
    if (n < 1) {slideIndex = slides.length}
    for (i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
    }
    for (i = 0; i < dots.length; i++) {
      dots[i].className = dots[i].className.replace(" active", "");
    }
    slides[slideIndex-1].style.display = "block";
    dots[slideIndex-1].className += " active";
    captionText.innerHTML = dots[slideIndex-1].alt;
  }


  

//         accordion        \\

let acc = document.getElementsByClassName("accordion");
let i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function () {
    this.classList.toggle("active");
    let panel = this.nextElementSibling;
    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
}
