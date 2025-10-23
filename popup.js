
// Get all food cards
const foodCards = document.querySelectorAll('.food-card');

// Add click event to each card
foodCards.forEach(card => {
  card.addEventListener('click', function() {
    const popupId = this.getAttribute('data-popup');
    const popup = document.getElementById(popupId);
    popup.style.display = 'block';
  });
});

// Get all close buttons
const closeBtns = document.querySelectorAll('.close-btn');

// Add click event to each close button
closeBtns.forEach(btn => {
  btn.addEventListener('click', function() {
    this.closest('.popup-overlay').style.display = 'none';
  });
});

// Close popup when clicking outside
const popups = document.querySelectorAll('.popup-overlay');
popups.forEach(popup => {
  popup.addEventListener('click', function(e) {
    if (e.target === popup) {
      popup.style.display = 'none';
    }
  });
});
// Open popup
document.querySelector(".open-popup").addEventListener("click", function() {
  document.getElementById("popup-mkgradcake").style.display = "flex";
});

// Close popup
document.querySelector(".close-btn").addEventListener("click", function() {
  document.getElementById("popup-mkgradcake").style.display = "none";
});
