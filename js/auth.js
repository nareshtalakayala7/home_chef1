// Handles login, signup and profile pages

document.addEventListener('DOMContentLoaded', () => {
  const userLoginForm = document.getElementById('userLoginForm');
  const chefLoginForm = document.getElementById('chefLoginForm');
  const userSignupForm = document.getElementById('userSignupForm');
  const chefSignupForm = document.getElementById('chefSignupForm');
  const userProfileForm = document.getElementById('userProfileForm');
  const chefProfileForm = document.getElementById('chefProfileForm');

  if (userLoginForm) initUserLogin(userLoginForm);
  if (chefLoginForm) initChefLogin(chefLoginForm);
  if (userSignupForm) initUserSignup(userSignupForm);
  if (chefSignupForm) initChefSignup(chefSignupForm);
  if (userProfileForm) initUserProfile(userProfileForm);
  if (chefProfileForm) initChefProfile(chefProfileForm);
});

function initUserLogin(form) {
  const msg = document.getElementById('userLoginMessage');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('userEmail').value.trim();
    const name = email.split('@')[0] || 'User';
    setCurrentUser({ name, email });
    setCurrentChef(null);
    if (msg) {
      msg.textContent = 'Logged in. Redirecting to home…';
      msg.classList.remove('hidden', 'error');
      msg.classList.add('success');
    }
    setTimeout(() => (window.location.href = 'index.html'), 800);
  });
}

function initChefLogin(form) {
  const msg = document.getElementById('chefLoginMessage');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('chefEmail').value.trim();
    const name = email.split('@')[0] || 'Chef';
    setCurrentChef({ name, email });
    setCurrentUser(null);
    if (msg) {
      msg.textContent = 'Logged in as chef. Redirecting to dashboard…';
      msg.classList.remove('hidden', 'error');
      msg.classList.add('success');
    }
    setTimeout(() => (window.location.href = 'chef_dashboard.html'), 800);
  });
}

function initUserSignup(form) {
  const msg = document.getElementById('userSignupMessage');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    const pwd = document.getElementById('userPassword').value;
    const pwd2 = document.getElementById('userPassword2').value;

    if (pwd !== pwd2) {
      msg.textContent = 'Passwords do not match.';
      msg.classList.remove('hidden', 'success');
      msg.classList.add('error');
      return;
    }

    setCurrentUser({ name, email });
    setCurrentChef(null);
    msg.textContent = 'Account created. Let’s set up your profile…';
    msg.classList.remove('hidden', 'error');
    msg.classList.add('success');

    setTimeout(() => (window.location.href = 'user_profile.html'), 900);
  });
}

function initChefSignup(form) {
  const msg = document.getElementById('chefSignupMessage');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('chefName').value.trim();
    const email = document.getElementById('chefEmail').value.trim();
    const speciality = document.getElementById('chefSpeciality').value.trim();
    const pwd = document.getElementById('chefPassword').value;
    const pwd2 = document.getElementById('chefPassword2').value;

    if (pwd !== pwd2) {
      msg.textContent = 'Passwords do not match.';
      msg.classList.remove('hidden', 'success');
      msg.classList.add('error');
      return;
    }

    setCurrentChef({ name, email, speciality });
    setCurrentUser(null);
    msg.textContent = 'Chef account created. Let’s complete your profile…';
    msg.classList.remove('hidden', 'error');
    msg.classList.add('success');

    setTimeout(() => (window.location.href = 'chef_profile.html'), 900);
  });
}

function initUserProfile(form) {
  const msg = document.getElementById('userProfileMessage');
  const user = getCurrentUser() || {};
  const nameInput = document.getElementById('profileName');
  const emailInput = document.getElementById('profileEmail');
  const phoneInput = document.getElementById('profilePhone');
  const addrInput = document.getElementById('profileAddress');
  const prefsInput = document.getElementById('profilePrefs');

  nameInput.value = user.name || '';
  emailInput.value = user.email || '';

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const updated = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      address: addrInput.value.trim(),
      preferences: prefsInput.value.trim()
    };
    setCurrentUser(updated);
    msg.textContent = 'Profile saved. You can start ordering now!';
    msg.classList.remove('hidden');
    msg.classList.add('success');

    setTimeout(() => (window.location.href = 'index.html'), 900);
  });
}

function initChefProfile(form) {
  const msg = document.getElementById('chefProfileMessage');
  const chef = getCurrentChef() || {};
  const nameInput = document.getElementById('chefProfileName');
  const emailInput = document.getElementById('chefProfileEmail');
  const cuisineInput = document.getElementById('chefProfileCuisine');
  const cityInput = document.getElementById('chefProfileCity');
  const bioInput = document.getElementById('chefProfileBio');

  nameInput.value = chef.name || '';
  emailInput.value = chef.email || '';
  cuisineInput.value = chef.speciality || '';

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const updated = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      speciality: cuisineInput.value.trim(),
      city: cityInput.value.trim(),
      bio: bioInput.value.trim()
    };
    setCurrentChef(updated);
    msg.textContent = 'Chef profile saved. Welcome to your dashboard!';
    msg.classList.remove('hidden');
    msg.classList.add('success');

    setTimeout(() => (window.location.href = 'chef_dashboard.html'), 900);
  });
}