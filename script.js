// Grab DOM elements once (good practice)
const colorInput = document.getElementById('colorInput');
const textInput = document.getElementById('textInput');
const changeBgBtn = document.getElementById('changeBgBtn');
const updateTextBtn = document.getElementById('updateTextBtn');
const preview = document.getElementById('preview');

/**
 * Checks if a string is a valid CSS color.
 * Approach: assign the value to a temporary element's style and
 * check whether the browser accepted it (style.backgroundColor becomes non-empty).
 *
 * @param {string} colorStr - user-entered color string
 * @returns {boolean} true if valid color, false otherwise
 */
function isValidColor(colorStr) {
  // Empty string is invalid
  if (!colorStr || colorStr.trim() === '') return false;

  // Use a temporary element's style
  const s = document.createElement('div').style;
  s.backgroundColor = '';
  s.backgroundColor = colorStr; // try to set it
  // Browsers normalize/accept valid colors; invalid stays empty string
  return s.backgroundColor !== '';
}

/**
 * Event handler for changing the background color of the preview div.
 */
changeBgBtn.addEventListener('click', () => {
  const color = colorInput.value.trim();

  if (!isValidColor(color)) {
    alert('Invalid color name!');
    return;
  }

  // Valid color — apply to preview div
  preview.style.backgroundColor = color;
});

/**
 * Event handler for updating the text content of the preview div.
 */
updateTextBtn.addEventListener('click', () => {
  const text = textInput.value;

  if (!text || text.trim() === '') {
    alert('Please enter some text!');
    return;
  }

  // Update preview text (preserving any existing inline styles)
  preview.textContent = text;
});
