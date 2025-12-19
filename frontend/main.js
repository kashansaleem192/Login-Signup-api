const form = document.getElementById('authForm');
const toggleLink = document.getElementById('toggleForm');
let isLogin = false; // false = Sign Up mode, true = Login mode

toggleLink.addEventListener('click', (e) => {
  e.preventDefault();
  isLogin = !isLogin;

  // Update form title
  form.querySelector('h2').innerText = isLogin ? 'Login' : 'Sign Up';

  // Update button text
  form.querySelector('button').innerText = isLogin ? 'Login' : 'Sign Up';

  // Toggle email field visibility
  const emailInput = form.querySelector('#email');
  emailInput.style.display = isLogin ? 'none' : 'block';
  emailInput.required = !isLogin; // email required only in signup

  // Update toggle link text
  toggleLink.innerText = isLogin ? 'Sign Up' : 'Login';
});
