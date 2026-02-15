const userNameInput = document.querySelector('#name-input');
const userNameOutput = document.querySelector('#name-output');
userNameInput.addEventListener(
  'input',
  () =>
    (userNameOutput.textContent =
      userNameInput.value.trim() === ''
        ? 'Anonymous'
        : userNameInput.value.trim())
);
