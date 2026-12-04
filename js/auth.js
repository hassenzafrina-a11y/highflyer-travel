// ─── ADMIN AUTH & USER MANAGEMENT ─────────────────────────

const SUPER_ADMIN_USERNAME = 'zafrina';
const SUPER_ADMIN_DEFAULT_PW = 'highflyer2026';
const SUPER_ADMIN_PW_KEY = 'hf_super_pw';
const USERS_KEY = 'hf_users';
const SESSION_KEY = 'hf_admin_session';

// ── User store ──
function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || '[]'); }
  catch { return []; }
}
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// ── Session ──
function getSession() {
  try { return JSON.parse(sessionStorage.getItem(SESSION_KEY)); }
  catch { return null; }
}
function isAuthenticated() { return !!getSession(); }
function isSuperAdmin() {
  const s = getSession();
  return s && s.role === 'superadmin';
}

// ── Authenticate ──
function authenticate(username, password) {
  const uname = username.trim().toLowerCase();
  const superPw = localStorage.getItem(SUPER_ADMIN_PW_KEY) || SUPER_ADMIN_DEFAULT_PW;
  if (uname === SUPER_ADMIN_USERNAME && password === superPw) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ username: SUPER_ADMIN_USERNAME, role: 'superadmin' }));
    return true;
  }
  const users = getUsers();
  const user = users.find(u => u.username.toLowerCase() === uname && u.password === password);
  if (user) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ username: user.username, role: 'admin' }));
    return true;
  }
  return false;
}

function logout() {
  sessionStorage.removeItem(SESSION_KEY);
  window.location.reload();
}

// ── Initials helper ──
function getInitials(session) {
  if (session.role === 'superadmin') {
    const n = SUPER_ADMIN_USERNAME;
    return n.slice(0, 1).toUpperCase();
  }
  const users = getUsers();
  const user = users.find(u => u.username === session.username);
  if (user && user.first_name && user.last_name) {
    return (user.first_name[0] + user.last_name[0]).toUpperCase();
  }
  return session.username.slice(0, 2).toUpperCase();
}

function getDisplayName(session) {
  if (session.role === 'superadmin') return SUPER_ADMIN_USERNAME;
  const users = getUsers();
  const user = users.find(u => u.username === session.username);
  if (user && user.first_name) return user.first_name + (user.last_name ? ' ' + user.last_name : '');
  return session.username;
}

// ── Apply UI based on role ──
function applyRoleUI() {
  const session = getSession();
  if (!session) return;

  const initials = getInitials(session);
  const displayName = getDisplayName(session);

  const usernameEl = document.getElementById('topbar-username');
  if (usernameEl) usernameEl.textContent = displayName;

  const avatar = document.getElementById('topbar-avatar');
  if (avatar) avatar.textContent = initials;

  const roleBadge = document.getElementById('topbar-role');
  if (roleBadge) {
    roleBadge.textContent = session.role === 'superadmin' ? 'Super Admin' : 'Admin';
    roleBadge.style.background = session.role === 'superadmin' ? 'var(--gold)' : 'var(--primary)';
    roleBadge.style.color = session.role === 'superadmin' ? 'var(--navy)' : '#fff';
  }

  const usersNav = document.getElementById('nav-users');
  if (usersNav) usersNav.style.display = session.role === 'superadmin' ? 'flex' : 'none';

  const pwSection = document.getElementById('password-change-section');
  if (pwSection) pwSection.style.display = session.role === 'superadmin' ? 'block' : 'none';
}

// ── Init ──
function initAdminAuth() {
  if (isAuthenticated()) {
    document.getElementById('auth-overlay').style.display = 'none';
    document.getElementById('admin-app').style.display = 'flex';
    applyRoleUI();
    return;
  }
  document.getElementById('auth-overlay').style.display = 'flex';
  document.getElementById('admin-app').style.display = 'none';
}

function handleLogin(e) {
  e.preventDefault();
  const username = document.getElementById('admin-username').value;
  const password = document.getElementById('admin-password').value;
  const errEl = document.getElementById('auth-error');

  if (authenticate(username, password)) {
    document.getElementById('auth-overlay').style.display = 'none';
    document.getElementById('admin-app').style.display = 'flex';
    applyRoleUI();
  } else {
    errEl.style.display = 'block';
    document.getElementById('admin-password').value = '';
    document.getElementById('admin-password').focus();
    setTimeout(() => errEl.style.display = 'none', 3000);
  }
}

// ── Password change — superadmin only ──
function changePassword() {
  if (!isSuperAdmin()) { alert('Only the super admin can change the password.'); return; }
  const np = document.getElementById('new-password').value;
  const cp = document.getElementById('confirm-password').value;
  if (!np) { alert('Please enter a new password.'); return; }
  if (np !== cp) { alert('Passwords do not match.'); return; }
  if (np.length < 8) { alert('Password must be at least 8 characters.'); return; }
  localStorage.setItem(SUPER_ADMIN_PW_KEY, np);
  showToast('Password updated. Use it next time you log in.');
  document.getElementById('new-password').value = '';
  document.getElementById('confirm-password').value = '';
}

// ── User management — superadmin only ──
function escHtml(str) {
  return String(str).replace(/[&<>"']/g, m =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m]);
}

function userInitials(u) {
  if (u.first_name && u.last_name) return (u.first_name[0] + u.last_name[0]).toUpperCase();
  if (u.first_name) return u.first_name.slice(0, 2).toUpperCase();
  return u.username.slice(0, 2).toUpperCase();
}

function userDisplayName(u) {
  if (u.first_name) return u.first_name + (u.last_name ? ' ' + u.last_name : '');
  return u.username;
}

function renderUsersPanel() {
  if (!isSuperAdmin()) return;
  const users = getUsers();
  const list = document.getElementById('users-list');
  if (!list) return;

  if (users.length === 0) {
    list.innerHTML = '<p style="color:var(--gray);font-size:14px;padding:16px 0">No team members yet. Create one below.</p>';
    return;
  }

  list.innerHTML = users.map((u, i) => `
    <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;background:var(--light);border-radius:10px;margin-bottom:10px">
      <div style="display:flex;align-items:center;gap:12px">
        <div class="user-avatar">${escHtml(userInitials(u))}</div>
        <div>
          <div style="font-weight:700;color:var(--dark);font-size:14px">${escHtml(userDisplayName(u))}</div>
          <div style="font-size:12px;color:var(--gray);margin-top:2px">@${escHtml(u.username)} · Admin</div>
        </div>
      </div>
      <div style="display:flex;gap:8px">
        <button class="btn" style="padding:6px 14px;font-size:12px;background:#fff;color:var(--dark);border:1px solid var(--light-gray)" onclick="resetUserPassword(${i})">Reset Password</button>
        <button class="btn" style="padding:6px 14px;font-size:12px;background:#EF4444;color:#fff" onclick="deleteUser(${i})">Delete</button>
      </div>
    </div>
  `).join('');
}

function createUser() {
  if (!isSuperAdmin()) return;
  const first_name = (document.getElementById('new-first-name')?.value || '').trim();
  const last_name = (document.getElementById('new-last-name')?.value || '').trim();
  const username = document.getElementById('new-username').value.trim();
  const password = document.getElementById('new-user-password').value;
  if (!first_name || !last_name) { alert('Please enter the user\'s first and last name.'); return; }
  if (!username || !password) { alert('Please fill in both username and password.'); return; }
  if (password.length < 8) { alert('Password must be at least 8 characters.'); return; }
  if (username.toLowerCase() === SUPER_ADMIN_USERNAME) { alert('That username is reserved.'); return; }
  const users = getUsers();
  if (users.find(u => u.username.toLowerCase() === username.toLowerCase())) {
    alert('A user with that username already exists.');
    return;
  }
  users.push({ username, first_name, last_name, password, role: 'admin' });
  saveUsers(users);
  ['new-first-name','new-last-name','new-username','new-user-password'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  renderUsersPanel();
  showToast(`${first_name} ${last_name} added as Admin.`);
}

function deleteUser(idx) {
  if (!isSuperAdmin()) return;
  const users = getUsers();
  if (!users[idx]) return;
  const name = users[idx].username;
  if (!confirm(`Delete user "${name}"? This cannot be undone.`)) return;
  users.splice(idx, 1);
  saveUsers(users);
  renderUsersPanel();
  showToast(`User "${name}" deleted.`);
}

function resetUserPassword(idx) {
  if (!isSuperAdmin()) return;
  const users = getUsers();
  if (!users[idx]) return;
  const newPw = prompt(`New password for "${users[idx].username}" (min 8 characters):`);
  if (newPw === null) return;
  if (newPw.length < 8) { alert('Password must be at least 8 characters.'); return; }
  users[idx].password = newPw;
  saveUsers(users);
  showToast(`Password for "${users[idx].username}" updated.`);
}
