// Toggle Menu Functionaliy Start
document.addEventListener("DOMContentLoaded", function () {
  document.querySelector(".menu-icon").addEventListener("click", function () {
    document.body.classList.add("menuToggle");
  });

  document.querySelector(".close-icon").addEventListener("click", function () {
    document.body.classList.remove("menuToggle");
  });
});
// Toggle Menu Functionaliy End

// Header Scroll JS Start
document.addEventListener("DOMContentLoaded", function () {
  window.addEventListener("scroll", function () {
    var header = document.querySelector(".main-header");
    if (window.scrollY > 0) {
      header.classList.add("fixed-header");
    } else {
      header.classList.remove("fixed-header");
    }
  });
});
// Header Scroll JS Start

// AOS JS Start
AOS.init();
// AOS JS Start

//  Accordion JS Start
const accordionItemHeaders = document.querySelectorAll(".accordion-item-header");

accordionItemHeaders.forEach(accordionItemHeader => {
    accordionItemHeader.addEventListener("click", event => {

        // If you need one item open at a time!

        //     const currentlyActiveAccordionItemHeader = document.querySelector(".accordion-item-header.active");
        //     if(currentlyActiveAccordionItemHeader && currentlyActiveAccordionItemHeader!==accordionItemHeader) {
        //        currentlyActiveAccordionItemHeader.classList.toggle("active");
        //        currentlyActiveAccordionItemHeader.nextElementSibling.style.maxHeight = 0;
        //      }

        accordionItemHeader.classList.toggle("active");
        const accordionItemBody = accordionItemHeader.nextElementSibling;
        if (accordionItemHeader.classList.contains("active")) {
            accordionItemBody.style.maxHeight = accordionItemBody.scrollHeight + "px";
        }
        else {
            accordionItemBody.style.maxHeight = 0;
        }

    });
});

//  Accordion JS End


// Read More JS Start
document.querySelectorAll('.subpage-readmore-btn').forEach(function(button) {
  button.addEventListener('click', function(e) {
    e.preventDefault();
    const content = button.parentElement.previousElementSibling;
    if (content) {
      if (content.style.height) {
        content.style.height = null;
      } else {
        content.style.height = content.scrollHeight + 'px';
      }
    }
    button.textContent = button.textContent === 'Διαβάστε Λιγότερα' ? 'Διαβάστε περισσότερα' : 'Διαβάστε Λιγότερα';
  });
});
// Read More JS End


// Newsletter Validations JS Start
function validateEmail() {
  const emailInput = document.getElementById("email-input");
  const emailValue = emailInput.value.trim();

 
  if (!emailValue) {
      alert("Παρακαλώ εισάγετε το Email σας.");
      emailInput.focus();
      return false;
  }


  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailPattern.test(emailValue)) {
      alert("Παρακαλώ εισάγετε μια έγκυρη διεύθυνση email.");
      emailInput.focus();
      return false;
  }

  alert("Επιτυχής εγγραφή!");
}
// Newsletter Validations JS End




