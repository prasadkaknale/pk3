const updateButton = document.getElementById('updateButton');
const messageCard = document.getElementById('messageCard');

const messages = [
  'The page has been updated using JavaScript.',
  'Nice! You clicked the button.',
  'This demo is built with HTML, CSS, and JS.',
  'You can change the text, style, or behavior here.',
];

let currentIndex = 0;

updateButton.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % messages.length;
  messageCard.textContent = messages[currentIndex];
});
