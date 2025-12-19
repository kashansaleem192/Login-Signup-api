const form = document.getElementById('loginForm');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  try {
    const res = await fetch('http://localhost:2000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    alert(data.message);

    if (res.status === 200 && data.token) {
      localStorage.setItem('token', data.token);
      // redirect to dashboard if exists
    }
  } catch (err) {
    console.error(err);
    alert('Something went wrong');
  }
});
