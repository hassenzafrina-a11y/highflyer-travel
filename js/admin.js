// ─── STORAGE ──────────────────────────────────
const POSTS_KEY = 'hf_posts_v3';
const TOKEN_KEY = 'hf_github_token';

function getPosts() {
  return JSON.parse(localStorage.getItem(POSTS_KEY) || '[]');
}

function savePosts(posts) {
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
}

function getGithubToken() {
  return localStorage.getItem(TOKEN_KEY) || '';
}

function setGithubToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

// ─── HELPERS ─────────────────────────────────
function generateId() {
  return 'post-' + Date.now();
}

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function stripHtml(html) {
  const div = document.createElement('div');
  div.innerHTML = html;
  return div.textContent || '';
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatDateLong(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function setEl(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function setVal(id, val) {
  const el = document.getElementById(id);
  if (el) el.value = val;
}

function getVal(id) {
  return document.getElementById(id)?.value || '';
}

function toBase64(str) {
  return btoa(unescape(encodeURIComponent(str)));
}

function jstr(val) {
  return JSON.stringify(val);
}

// ─── NAVIGATION ───────────────────────────────
let currentPanel = 'dashboard';
let editingPostId = null;
let deleteTargetId = null;

function showPanel(name) {
  currentPanel = name;
  document.querySelectorAll('.admin-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.admin-nav-item').forEach(n => n.classList.remove('active'));

  const panel = document.getElementById('panel-' + name);
  const navItem = document.querySelector(`[data-panel="${name}"]`);
  if (panel) panel.classList.add('active');
  if (navItem) navItem.classList.add('active');

  const topbarTitle = document.getElementById('topbar-title');
  const titles = { dashboard: 'Dashboard', posts: 'Blog Posts', new: 'New Post', settings: 'Settings', promotions: 'Promotions & Deals', enquiries: 'Enquiries', analytics: 'Analytics' };
  if (topbarTitle) topbarTitle.textContent = (name === 'new' && editingPostId) ? 'Edit Post' : (titles[name] || 'Dashboard');

  if (name === 'dashboard') renderDashboard();
  if (name === 'posts') renderPostsTable();
  if (name === 'new' && !editingPostId) resetEditor();
  if (name === 'settings') loadSettings();
  if (name === 'promotions') renderPromosPanel();
  if (name === 'enquiries') loadEnquiriesSettings();
  if (name === 'analytics') loadAnalyticsSettings();
}

// ─── DASHBOARD ────────────────────────────────
function renderDashboard() {
  const posts = getPosts();
  const published = posts.filter(p => p.published).length;
  const drafts = posts.filter(p => !p.published).length;
  const categories = [...new Set(posts.map(p => p.category))].length;

  const pending = posts.filter(p => p.pendingReview && !p.published).length;
  setEl('stat-total', posts.length);
  setEl('stat-published', published);
  setEl('stat-drafts', drafts);
  setEl('stat-categories', categories);
  setEl('stat-promos', getPromos().filter(p => p.active).length);
  // Show pending reviews badge on drafts card if any
  const draftsCard = document.querySelector('[data-panel="posts"]');
  const pendingBadge = document.getElementById('pending-review-badge');
  if (pendingBadge) pendingBadge.textContent = pending > 0 ? ` (${pending} awaiting review)` : '';

  const recentBody = document.getElementById('recent-posts-body');
  if (!recentBody) return;

  const recent = [...posts].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
  recentBody.innerHTML = recent.map(p => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:12px">
          <img class="post-thumb" src="${p.image || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=120&q=60'}" alt="">
          <strong style="font-size:14px">${p.title}</strong>
        </div>
      </td>
      <td>${p.category}</td>
      <td><span class="status-badge ${p.published ? 'status-published' : p.pendingReview ? 'status-pending' : 'status-draft'}">${p.published ? 'Published' : p.pendingReview ? '⏳ Pending Review' : 'Draft'}</span></td>
      <td>${formatDate(p.date)}</td>
      <td>
        <div class="table-actions">
          <button class="table-btn table-btn-edit" onclick="editPost('${p.id}')">Edit</button>
          <button class="table-btn table-btn-view" onclick="viewPost('${p.slug}')">${p.published ? 'View' : 'Preview'}</button>
        </div>
      </td>
    </tr>
  `).join('') || '<tr><td colspan="5" style="text-align:center;color:var(--gray);padding:30px">No posts yet. <a href="#" onclick="showPanel(\'new\')" style="color:var(--navy)">Create your first post →</a></td></tr>';
}

// ─── POSTS TABLE ─────────────────────────────
function renderPostsTable() {
  const posts = getPosts();
  const tbody = document.getElementById('posts-table-body');
  if (!tbody) return;

  tbody.innerHTML = posts.map(p => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:12px">
          <img class="post-thumb" src="${p.image || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=120&q=60'}" alt="">
          <div>
            <strong style="font-size:14px;display:block">${p.title}</strong>
            <span style="font-size:12px;color:var(--gray)">${(p.excerpt || '').substring(0, 60)}…</span>
          </div>
        </div>
      </td>
      <td>${p.category}</td>
      <td>${p.author}</td>
      <td><span class="status-badge ${p.published ? 'status-published' : p.pendingReview ? 'status-pending' : 'status-draft'}">${p.published ? 'Published' : p.pendingReview ? '⏳ Pending Review' : 'Draft'}</span></td>
      <td>${formatDate(p.date)}</td>
      <td>
        <div class="table-actions">
          <button class="table-btn table-btn-edit" onclick="editPost('${p.id}')">Edit</button>
          <button class="table-btn table-btn-view" onclick="viewPost('${p.slug}')">${p.published ? 'View' : 'Preview'}</button>
          <button class="table-btn table-btn-delete" onclick="confirmDelete('${p.id}')">Delete</button>
        </div>
      </td>
    </tr>
  `).join('') || '<tr><td colspan="6" style="text-align:center;color:var(--gray);padding:30px">No posts yet.</td></tr>';
}

function searchPosts(query) {
  const q = query.toLowerCase();
  const posts = getPosts();
  const filtered = q ? posts.filter(p =>
    p.title.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    (p.author || '').toLowerCase().includes(q)
  ) : posts;

  const tbody = document.getElementById('posts-table-body');
  if (!tbody) return;

  tbody.innerHTML = filtered.map(p => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:12px">
          <img class="post-thumb" src="${p.image || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=120&q=60'}" alt="">
          <div>
            <strong style="font-size:14px;display:block">${p.title}</strong>
            <span style="font-size:12px;color:var(--gray)">${(p.excerpt || '').substring(0, 60)}…</span>
          </div>
        </div>
      </td>
      <td>${p.category}</td>
      <td>${p.author}</td>
      <td><span class="status-badge ${p.published ? 'status-published' : p.pendingReview ? 'status-pending' : 'status-draft'}">${p.published ? 'Published' : p.pendingReview ? '⏳ Pending Review' : 'Draft'}</span></td>
      <td>${formatDate(p.date)}</td>
      <td>
        <div class="table-actions">
          <button class="table-btn table-btn-edit" onclick="editPost('${p.id}')">Edit</button>
          <button class="table-btn table-btn-view" onclick="viewPost('${p.slug}')">${p.published ? 'View' : 'Preview'}</button>
          <button class="table-btn table-btn-delete" onclick="confirmDelete('${p.id}')">Delete</button>
        </div>
      </td>
    </tr>
  `).join('') || '<tr><td colspan="6" style="text-align:center;color:var(--gray);padding:30px">No posts found.</td></tr>';
}

// ─── EDITOR ──────────────────────────────────
function updatePublishBtnLabel() {
  const label = isSuperAdmin() ? 'Publish ✈' : '📤 Request Publish';
  ['publish-btn-top', 'publish-btn-bottom'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.textContent = label;
  });
}

function resetEditor() {
  editingPostId = null;
  updatePublishBtnLabel();
  setVal('post-title', '');
  setVal('post-category', '');
  setVal('post-tags', '');
  setVal('post-author', 'HighFlyer Travel');
  setVal('post-date', new Date().toISOString().split('T')[0]);
  setVal('post-excerpt', '');
  setVal('post-image', '');
  setVal('post-image-alt', '');
  setVal('post-status', 'published');
  const editor = document.getElementById('post-content');
  if (editor) editor.innerHTML = '';
  updateImagePreview('');
  const heading = document.getElementById('editor-heading');
  if (heading) heading.textContent = 'Create New Post';
}

function editPost(id) {
  const posts = getPosts();
  const post = posts.find(p => p.id === id);
  if (!post) return;

  editingPostId = id;
  showPanel('new');
  updatePublishBtnLabel();

  const heading = document.getElementById('editor-heading');
  if (heading) heading.textContent = 'Edit Post';

  setTimeout(() => {
    setVal('post-title', post.title);
    setVal('post-category', post.category);
    setVal('post-tags', (post.tags || []).join(', '));
    setVal('post-author', post.author);
    setVal('post-date', post.date);
    setVal('post-excerpt', post.excerpt);
    setVal('post-image', post.image || '');
    setVal('post-image-alt', post.imageAlt || '');
    setVal('post-status', post.published ? 'published' : 'draft');
    const editor = document.getElementById('post-content');
    if (editor) editor.innerHTML = post.content || '';
    updateImagePreview(post.image || '');
  }, 50);
}

function savePost(publish) {
  const title = getVal('post-title').trim();
  if (!title) { alert('Please enter a post title.'); return; }

  const content = document.getElementById('post-content')?.innerHTML || '';
  const excerpt = getVal('post-excerpt').trim() || stripHtml(content).substring(0, 160) + '...';
  const tagsRaw = getVal('post-tags');
  const tags = tagsRaw ? tagsRaw.split(',').map(t => t.trim()).filter(Boolean) : [];
  const statusVal = getVal('post-status');
  const shouldPublish = publish !== undefined ? publish : statusVal === 'published';

  const postData = {
    id: editingPostId || generateId(),
    title,
    slug: editingPostId
      ? (getPosts().find(p => p.id === editingPostId)?.slug || slugify(title))
      : slugify(title),
    category: getVal('post-category') || 'Destinations',
    tags,
    image: getVal('post-image').trim(),
    imageAlt: getVal('post-image-alt').trim(),
    excerpt,
    content,
    author: getVal('post-author') || 'HighFlyer Travel',
    date: getVal('post-date') || new Date().toISOString().split('T')[0],
    published: shouldPublish
  };

  const posts = getPosts();
  const idx = posts.findIndex(p => p.id === postData.id);
  if (idx > -1) posts[idx] = postData;
  else posts.unshift(postData);
  savePosts(posts);

  if (shouldPublish) {
    if (!isSuperAdmin()) {
      // Non-admin: save as draft and send review request
      requestPublish(postData);
      return;
    }
    const token = getGithubToken();
    if (token) {
      publishToGitHub(postData);
    } else {
      showPanel('settings');
      setTimeout(() => {
        showTokenEdit();
        const field = document.getElementById('github-token');
        if (field) {
          field.focus();
          field.style.borderColor = '#EF4444';
          field.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.2)';
          setTimeout(() => { field.style.borderColor = ''; field.style.boxShadow = ''; }, 4000);
        }
        showToast('⚠️ Paste your GitHub token below to publish posts live.', 6000);
      }, 150);
    }
  } else {
    showToast('Draft saved!');
    showPanel('posts');
  }
}

function requestPublish(postData) {
  postData.published = false;
  postData.pendingReview = true;
  const posts = getPosts();
  const idx = posts.findIndex(p => p.id === postData.id);
  if (idx > -1) posts[idx] = postData; else posts.unshift(postData);
  savePosts(posts);

  const code = btoa(unescape(encodeURIComponent(JSON.stringify(postData))));
  fetch('https://formspree.io/f/xbgonayn', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      _subject: `📝 Review Request: ${postData.title}`,
      name: postData.author,
      post_title: postData.title,
      post_category: postData.category,
      post_date: postData.date,
      message: `A blog post has been submitted for review.\n\nTitle: ${postData.title}\nAuthor: ${postData.author}\nCategory: ${postData.category}\n\nExcerpt:\n${postData.excerpt}\n\n── IMPORT CODE (paste into Admin → Blog Posts → Import Post) ──\n${code}`
    })
  }).catch(() => {});

  showToast('✅ Review request sent! Zafrina will be notified by email.', 5000);
  showPanel('posts');
}

function showImportModal() {
  const m = document.getElementById('import-modal');
  if (m) { m.style.display = m.style.display === 'none' ? 'block' : 'none'; }
}

function hideImportModal() {
  const m = document.getElementById('import-modal');
  if (m) m.style.display = 'none';
  const inp = document.getElementById('import-code-input');
  if (inp) inp.value = '';
}

function importPost() {
  const code = document.getElementById('import-code-input')?.value.trim();
  if (!code) { alert('Paste the import code from the email first.'); return; }
  try {
    const post = JSON.parse(decodeURIComponent(escape(atob(code))));
    post.published = false;
    post.pendingReview = true;
    const posts = getPosts();
    const idx = posts.findIndex(p => p.id === post.id || p.slug === post.slug);
    if (idx > -1) posts[idx] = post; else posts.unshift(post);
    savePosts(posts);
    hideImportModal();
    renderPostsTable();
    showToast(`"${post.title}" imported as draft. Review and publish when ready.`, 5000);
  } catch (e) {
    alert('Invalid import code. Copy the full code block from the email and try again.');
  }
}

function viewPost(slug) {
  const post = getPosts().find(p => p.slug === slug);
  if (!post) { window.open(`blog-${slug}.html`, '_blank'); return; }

  if (!post.published) {
    // Draft: open a local preview with live site CSS
    let html = generateStaticHTML(post);
    html = html.replace('href="css/style.css?v=31"', 'href="https://www.highflyertravel.com/css/style.css?v=32"');
    html = html.replace(/src="(assets\/[^"]+)"/g, 'src="https://www.highflyertravel.com/$1"');
    html = html.replace(/src="(js\/[^"]+)"/g, 'src="https://www.highflyertravel.com/$1"');
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, '_blank');
    if (!win) showToast('Allow popups in your browser to preview drafts.');
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    return;
  }

  window.open(`blog-${slug}.html`, '_blank');
}

// ─── TOOLBAR ─────────────────────────────────
function formatText(cmd, val) {
  document.getElementById('post-content').focus();
  document.execCommand(cmd, false, val || null);
}

function insertLink() {
  const url = prompt('Enter URL:');
  if (url) {
    document.getElementById('post-content').focus();
    document.execCommand('createLink', false, url);
  }
}

function insertImage() {
  const url = prompt('Enter image URL:');
  if (url) {
    document.getElementById('post-content').focus();
    document.execCommand('insertHTML', false, `<img src="${url}" alt="" style="max-width:100%;border-radius:8px;margin:16px 0">`);
  }
}

// ─── IMAGE PREVIEW ───────────────────────────
function updateImagePreview(url) {
  const box = document.querySelector('.image-preview-box');
  if (!box) return;
  const img = box.querySelector('img');
  const placeholder = box.querySelector('.image-preview-placeholder');
  if (url) {
    img.src = url;
    img.style.display = 'block';
    if (placeholder) placeholder.style.display = 'none';
  } else {
    img.style.display = 'none';
    if (placeholder) placeholder.style.display = 'block';
  }
}

// ─── DELETE ──────────────────────────────────
function confirmDelete(id) {
  deleteTargetId = id;
  document.getElementById('delete-modal')?.classList.add('show');
}

function cancelDelete() {
  deleteTargetId = null;
  document.getElementById('delete-modal')?.classList.remove('show');
}

function doDelete() {
  if (!deleteTargetId) return;
  const posts = getPosts().filter(p => p.id !== deleteTargetId);
  savePosts(posts);
  deleteTargetId = null;
  document.getElementById('delete-modal')?.classList.remove('show');
  renderPostsTable();
  showToast('Post deleted locally.');
}

// ─── SETTINGS ────────────────────────────────
function loadSettings() {
  const token = getGithubToken();
  const savedView = document.getElementById('token-saved-view');
  const editView = document.getElementById('token-edit-view');
  const tokenInput = document.getElementById('github-token');
  if (token) {
    if (savedView) savedView.style.display = 'block';
    if (editView) editView.style.display = 'none';
    if (tokenInput) tokenInput.value = '';
  } else {
    if (savedView) savedView.style.display = 'none';
    if (editView) editView.style.display = 'block';
    if (tokenInput) tokenInput.value = '';
    const badge = document.getElementById('token-status-badge');
    if (badge) badge.innerHTML = '<span style="color:#EF4444;font-size:13px;font-weight:600">⚠️ No token — posts will not go live until you add one</span>';
  }
}

function showTokenEdit() {
  document.getElementById('token-saved-view').style.display = 'none';
  document.getElementById('token-edit-view').style.display = 'block';
  setTimeout(() => document.getElementById('github-token')?.focus(), 50);
}

function saveSettings() {
  const token = document.getElementById('github-token')?.value.trim() || '';
  setGithubToken(token);
  showToast(token ? '✅ Token saved! You can now publish posts live.' : 'Token removed.');
  loadSettings();
}

async function testGithubToken() {
  const token = document.getElementById('github-token')?.value.trim();
  if (!token) { alert('Enter a token first.'); return; }

  const btn = document.getElementById('test-token-btn');
  if (btn) btn.textContent = 'Testing…';

  try {
    const r = await fetch('https://api.github.com/repos/hassenzafrina-a11y/highflyer-travels', {
      headers: { Authorization: `token ${token}`, Accept: 'application/vnd.github.v3+json' }
    });
    if (r.ok) {
      showToast('Token works! GitHub connection is live.');
      if (btn) btn.textContent = '✓ Token Valid';
      setTimeout(() => { if (btn) btn.textContent = 'Test Connection'; }, 3000);
    } else {
      showToast('Token test failed: ' + r.status + ' ' + r.statusText);
      if (btn) btn.textContent = 'Test Connection';
    }
  } catch (e) {
    showToast('Connection failed: ' + e.message);
    if (btn) btn.textContent = 'Test Connection';
  }
}

// ─── GITHUB PUBLISHING ───────────────────────
const GITHUB_REPOS = [
  'hassenzafrina-a11y/highflyer-travels',
  'hassenzafrina-a11y/highflyer-travel'
];
const COMMITTER = { name: 'HighFlyer Admin', email: 'admin@highflyertravel.com' };

async function getFileSHA(repo, path, token) {
  try {
    const r = await fetch(`https://api.github.com/repos/${repo}/contents/${path}`, {
      headers: { Authorization: `token ${token}`, Accept: 'application/vnd.github.v3+json' }
    });
    if (r.ok) return (await r.json()).sha;
  } catch {}
  return null;
}

async function pushFileToRepo(repo, path, content, message, token) {
  const sha = await getFileSHA(repo, path, token);
  const body = { message, content: toBase64(content), committer: COMMITTER };
  if (sha) body.sha = sha;

  const r = await fetch(`https://api.github.com/repos/${repo}/contents/${path}`, {
    method: 'PUT',
    headers: {
      Authorization: `token ${token}`,
      'Content-Type': 'application/json',
      Accept: 'application/vnd.github.v3+json'
    },
    body: JSON.stringify(body)
  });

  if (!r.ok) {
    const err = await r.json();
    throw new Error(`GitHub API error on ${repo}/${path}: ${err.message || r.status}`);
  }
}

async function publishToGitHub(post) {
  const token = getGithubToken();
  if (!token) {
    showToast('No GitHub token. Add one in Settings.');
    showPanel('settings');
    return;
  }

  showProgress('Generating static page…', 5);

  try {
    const filename = `blog-${post.slug}.html`;
    const html = generateStaticHTML(post);
    const allPosts = getPosts().filter(p => p.published);
    const blogJs = generateBlogJs(allPosts);
    const sitemapXml = generateSitemapXml(allPosts);

    for (let i = 0; i < GITHUB_REPOS.length; i++) {
      const repo = GITHUB_REPOS[i];
      const baseProgress = 10 + i * 40;

      showProgress(`Pushing to ${repo.split('/')[1]}…`, baseProgress);
      await pushFileToRepo(repo, filename, html, `feat(blog): publish "${post.title}"`, token);

      showProgress(`Updating blog index on ${repo.split('/')[1]}…`, baseProgress + 15);
      await pushFileToRepo(repo, 'js/blog.js', blogJs, 'feat(blog): update post index', token);

      showProgress(`Updating sitemap on ${repo.split('/')[1]}…`, baseProgress + 25);
      await pushFileToRepo(repo, 'sitemap.xml', sitemapXml, 'feat(seo): update sitemap', token);
    }

    showProgress('Done!', 100);
    setTimeout(() => {
      hideProgress();
      showToast(`"${post.title}" is live! Hostinger deploys in ~5 minutes.`);
      showPanel('posts');
    }, 800);

  } catch (err) {
    hideProgress();
    console.error(err);
    showToast('Publish failed: ' + err.message);
  }
}

// ─── PROGRESS UI ─────────────────────────────
function showProgress(msg, pct) {
  let overlay = document.getElementById('publish-progress');
  if (!overlay) return;
  overlay.style.display = 'flex';
  const bar = document.getElementById('progress-bar');
  const label = document.getElementById('progress-label');
  if (bar) bar.style.width = pct + '%';
  if (label) label.textContent = msg;
}

function hideProgress() {
  const overlay = document.getElementById('publish-progress');
  if (overlay) overlay.style.display = 'none';
}

// ─── TEMPLATE: STATIC BLOG HTML ──────────────
function generateStaticHTML(post) {
  const allPosts = getPosts().filter(p => p.published);
  const dateFormatted = formatDateLong(post.date);
  const heroUrl = post.image ? post.image.replace(/\?.*$/, '') + '?w=1400&q=80' : 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1400&q=80';
  const socialUrl = post.image ? post.image.replace(/\?.*$/, '') + '?w=1200&q=80' : 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=80';
  const tags = post.tags || [];
  const tagsHtml = tags.map(t => `<span class="post-tag">${t}</span>`).join('');

  const recent = [...allPosts]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .filter(p => p.id !== post.id)
    .slice(0, 4);

  const recentHtml = recent.map(p => {
    const imgSrc = p.image ? p.image.replace(/\?.*$/, '') + '?w=120&q=60' : 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=120&q=60';
    return `
        <a href="blog-${p.slug}.html" class="sidebar-recent-post" style="text-decoration:none;color:inherit">
          <img src="${imgSrc}" alt="${p.imageAlt || p.title}" loading="lazy">
          <div>
            <div class="sidebar-recent-post-title">${p.title}</div>
            <div class="sidebar-recent-post-date">${formatDate(p.date)}</div>
          </div>
        </a>`;
  }).join('') || '<p style="font-size:13px;color:var(--gray)">No other posts yet.</p>';

  const related = allPosts.filter(p => p.id !== post.id && p.category === post.category).slice(0, 3);
  const relatedSection = related.length === 0 ? '' : `
  <section style="background:var(--light);padding:60px 40px" aria-labelledby="related-heading">
    <div class="section-header" style="margin-bottom:36px">
      <span class="section-tag">More to Read</span>
      <h2 id="related-heading" style="font-size:32px;font-weight:800;color:var(--navy)">Related Articles</h2>
    </div>
    <div class="blog-grid container">
      ${related.map(p => {
        const imgSrc = p.image ? p.image.replace(/\?.*$/, '') + '?w=600&q=80' : 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&q=80';
        return `
      <a class="blog-card" href="blog-${p.slug}.html" style="text-decoration:none;color:inherit">
        <img src="${imgSrc}" alt="${p.imageAlt || p.title}" loading="lazy">
        <div class="blog-card-body">
          <div class="blog-meta"><span class="blog-category">${p.category}</span></div>
          <h3>${p.title}</h3>
          <p>${p.excerpt}</p>
        </div>
        <div class="blog-card-footer"><span class="read-more">Read More →</span></div>
      </a>`;
      }).join('')}
    </div>
  </section>`;

  const titleEsc = post.title.replace(/"/g, '&quot;');
  const excerptEsc = post.excerpt.replace(/"/g, '&quot;');
  const titleJs = post.title.replace(/'/g, "\\'");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${post.title} | HighFlyer Travel</title>
  <meta name="description" content="${excerptEsc}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://www.highflyertravel.com/blog-${post.slug}.html">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${titleEsc}">
  <meta property="og:description" content="${excerptEsc}">
  <meta property="og:image" content="${socialUrl}">
  <meta property="og:url" content="https://www.highflyertravel.com/blog-${post.slug}.html">
  <meta property="og:site_name" content="HighFlyer Travel">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${titleEsc}">
  <meta name="twitter:description" content="${excerptEsc}">
  <meta name="twitter:image" content="${socialUrl}">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": ${jstr(post.title)},
    "description": ${jstr(post.excerpt)},
    "image": "${socialUrl}",
    "datePublished": "${post.date}",
    "dateModified": "${post.date}",
    "author": {"@type": "Person", "name": ${jstr(post.author)}},
    "publisher": {"@type": "Organization", "name": "HighFlyer Travel", "url": "https://www.highflyertravel.com"},
    "url": "https://www.highflyertravel.com/blog-${post.slug}.html",
    "keywords": ${jstr(tags.join(', '))},
    "articleSection": ${jstr(post.category)},
    "mainEntityOfPage": {"@type": "WebPage", "@id": "https://www.highflyertravel.com/blog-${post.slug}.html"}
  }
  <\/script>
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.highflyertravel.com/"},
      {"@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.highflyertravel.com/blog.html"},
      {"@type": "ListItem", "position": 3, "name": ${jstr(post.title)}, "item": "https://www.highflyertravel.com/blog-${post.slug}.html"}
    ]
  }
  <\/script>
  <link rel="stylesheet" href="css/style.css?v=31">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <style>
    .post-hero{position:relative;height:65vh;min-height:440px;display:flex;align-items:flex-end;padding:48px 40px;overflow:hidden}
    .post-hero-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
    .post-hero-overlay{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0.2) 0%,rgba(0,0,0,0.75) 100%)}
    .post-hero-content{position:relative;z-index:2;color:var(--white);max-width:820px}
    .post-hero-content .blog-category{background:var(--gold);color:var(--navy);margin-bottom:14px;display:inline-block}
    .post-hero-content h1{font-size:clamp(26px,4vw,48px);font-weight:800;line-height:1.2;margin-bottom:16px}
    .post-hero-meta{display:flex;align-items:center;gap:20px;font-size:14px;opacity:0.85;flex-wrap:wrap}
    .post-hero-meta span{display:flex;align-items:center;gap:6px}
    .post-body-wrapper{display:grid;grid-template-columns:1fr 300px;gap:48px;max-width:1100px;margin:0 auto;padding:56px 40px}
    .post-content{min-width:0}
    .post-content h2{font-size:26px;font-weight:800;color:var(--navy);margin:36px 0 14px;line-height:1.3}
    .post-content h3{font-size:20px;font-weight:700;color:var(--navy);margin:28px 0 10px}
    .post-content p{font-size:16px;color:#374151;line-height:1.85;margin-bottom:18px}
    .post-content img{width:100%;border-radius:var(--radius);margin:24px 0}
    .post-content ul,.post-content ol{padding-left:24px;margin-bottom:18px}
    .post-content li{font-size:15px;color:#374151;line-height:1.7;margin-bottom:8px}
    .post-content a{color:var(--navy)}
    .post-content table{width:100%;border-collapse:collapse;margin:20px 0;font-size:14px}
    .post-tags{display:flex;gap:8px;flex-wrap:wrap;margin-top:36px;padding-top:24px;border-top:1px solid var(--light-gray)}
    .post-tag{padding:5px 14px;border-radius:50px;border:1px solid var(--light-gray);font-size:12px;color:var(--gray);font-weight:500}
    .post-share{margin-top:32px;padding-top:24px;border-top:1px solid var(--light-gray)}
    .post-share p{font-size:14px;font-weight:600;margin-bottom:12px;color:var(--dark)}
    .share-btns{display:flex;gap:10px;flex-wrap:wrap}
    .share-btn{padding:8px 18px;border-radius:50px;font-size:13px;font-weight:600;cursor:pointer;border:none;font-family:'Poppins',sans-serif;transition:all 0.2s}
    .share-btn-fb{background:#1877F2;color:white}
    .share-btn-tw{background:#1DA1F2;color:white}
    .share-btn-wa{background:#25D366;color:white}
    .share-btn-copy{background:var(--light);color:var(--dark);border:1px solid var(--light-gray)}
    .share-btn:hover{opacity:0.85;transform:translateY(-1px)}
    .post-sidebar{align-self:start;position:sticky;top:100px}
    .sidebar-card{background:var(--white);border-radius:var(--radius);padding:22px;box-shadow:var(--card-shadow);margin-bottom:20px}
    .sidebar-card h3{font-size:14px;font-weight:700;color:var(--navy);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:16px}
    .sidebar-recent-post{display:flex;gap:12px;margin-bottom:14px}
    .sidebar-recent-post img{width:60px;height:44px;border-radius:6px;object-fit:cover;flex-shrink:0}
    .sidebar-recent-post-title{font-size:13px;font-weight:600;color:var(--dark);line-height:1.4}
    .sidebar-recent-post-date{font-size:11px;color:var(--gray);margin-top:3px}
    .sidebar-recent-post:hover .sidebar-recent-post-title{color:var(--navy)}
    .cta-sidebar{background:linear-gradient(135deg,var(--navy),var(--purple));border-radius:var(--radius);padding:24px;color:var(--white);text-align:center}
    .cta-sidebar h3{font-size:16px;font-weight:700;margin-bottom:10px;color:var(--white)}
    .cta-sidebar p{font-size:13px;opacity:0.85;margin-bottom:16px}
    @media(max-width:900px){.post-body-wrapper{grid-template-columns:1fr;gap:32px;padding:32px 20px}.post-sidebar{position:static}.post-hero{padding:32px 20px}}
  </style>
</head>
<body>
  <nav class="navbar" role="navigation" aria-label="Main navigation">
    <a href="index.html" class="nav-logo" aria-label="HighFlyer Travel Home">
      <img src="assets/logo.png" alt="HighFlyer Travel — Simplified Travel">
    </a>
    <ul class="nav-links">
      <li><a href="index.html">Home</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="services.html">Services</a></li>
      <li><a href="destinations.html">Destinations</a></li>
      <li><a href="inbound.html">Visit Sri Lanka</a></li>
      <li><a href="blog.html" class="active">Blog</a></li>
      <li><a href="contact.html" class="nav-cta">Contact Us</a></li>
    </ul>
    <button class="nav-toggle" aria-label="Toggle navigation">
      <span></span><span></span><span></span>
    </button>
  </nav>

  <main>
    <header class="post-hero" role="banner">
      <img class="post-hero-img" src="${heroUrl}" alt="${post.imageAlt || post.title}" loading="eager">
      <div class="post-hero-overlay"></div>
      <div class="post-hero-content">
        <span class="blog-category">${post.category}</span>
        <h1>${post.title}</h1>
        <div class="post-hero-meta">
          <span>✍ ${post.author}</span>
          <span>📅 ${dateFormatted}</span>
        </div>
      </div>
    </header>

    <div class="post-body-wrapper">
      <article class="post-content">
        ${post.content}
        <div class="post-tags">${tagsHtml}</div>
        <div class="post-share">
          <p>Share this article</p>
          <div class="share-btns">
            <button class="share-btn share-btn-fb" onclick="window.open('https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(location.href))">📘 Facebook</button>
            <button class="share-btn share-btn-tw" onclick="window.open('https://twitter.com/intent/tweet?url='+encodeURIComponent(location.href)+'&text='+encodeURIComponent('${titleJs}'))">🐦 Twitter</button>
            <button class="share-btn share-btn-wa" onclick="window.open('https://wa.me/?text='+encodeURIComponent('${titleJs} '+location.href))">💬 WhatsApp</button>
            <button class="share-btn share-btn-copy" onclick="copyUrl(this)">🔗 Copy Link</button>
          </div>
        </div>
      </article>

      <aside class="post-sidebar">
        <div class="cta-sidebar">
          <h3>Ready to Travel?</h3>
          <p>Let HighFlyer plan your perfect trip — flights, tours, and everything in between.</p>
          <a href="contact.html" class="btn btn-gold" style="width:100%;justify-content:center">Get a Free Quote</a>
        </div>
        <div class="sidebar-card">
          <h3>Recent Posts</h3>
          ${recentHtml}
        </div>
        <div class="sidebar-card">
          <h3>Categories</h3>
          <div style="display:flex;flex-direction:column;gap:8px">
            ${['Destinations','Travel Tips','Sri Lanka','Tours','Airlines & Flights','Travel Stories'].map(c =>
              `<a href="blog.html" style="font-size:13px;color:var(--gray);transition:color 0.2s" onmouseover="this.style.color='var(--navy)'" onmouseout="this.style.color='var(--gray)'">${c}</a>`
            ).join('')}
          </div>
        </div>
      </aside>
    </div>

    <section aria-labelledby="post-cta-heading">
      <div class="cta-banner animate-in">
        <h2 id="post-cta-heading">Ready to Plan Your Own Adventure?</h2>
        <p>Let HighFlyer Travel turn your travel dreams into reality — flights, tours, hotels and more.</p>
        <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap">
          <a href="contact.html" class="btn btn-gold">Get a Free Quote</a>
          <a href="https://wa.me/94779191001" target="_blank" rel="noopener noreferrer" class="btn btn-white-outline">💬 WhatsApp Us</a>
          <a href="tel:+94779191001" class="btn btn-white-outline">📞 Call Us</a>
        </div>
      </div>
    </section>

    ${relatedSection}
  </main>

  <footer role="contentinfo">
    <div class="footer-grid">
      <div class="footer-brand">
        <img src="assets/logo.png" alt="HighFlyer Travel" style="height:36px;margin-bottom:14px">
        <p>Simplified travel experiences for every kind of explorer. Based in Sri Lanka, connecting you to the world.</p>
        <div class="social-links">
          <a href="https://www.instagram.com/highflyer.travel/" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Instagram"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></a>
          <a href="https://www.facebook.com/people/HighFlyer-Travel/61582590789496/" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Facebook"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
          <a href="https://wa.me/94779191001" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="WhatsApp"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg></a>
        </div>
      </div>
      <div>
        <h4>Quick Links</h4>
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="about.html">About Us</a></li>
          <li><a href="services.html">Services</a></li>
          <li><a href="destinations.html">Destinations</a></li>
        </ul>
      </div>
      <div>
        <h4>Explore</h4>
        <ul>
          <li><a href="inbound.html">Inbound Sri Lanka</a></li>
          <li><a href="blog.html">Travel Blog</a></li>
          <li><a href="contact.html">Contact Us</a></li>
        </ul>
      </div>
      <div>
        <h4>Contact</h4>
        <ul class="footer-contact">
          <li><span>📞</span><span><a href="tel:+94779191001">+94 77 919 1001</a></span></li>
          <li><span>✉️</span><span><a href="mailto:highflyertravel25@gmail.com">highflyertravel25@gmail.com</a></span></li>
          <li><span>📍</span><span>Sri Lanka</span></li>
        </ul>
      </div>
    </div>
    <div style="text-align:center;margin-top:24px;padding-top:20px;border-top:1px solid rgba(255,255,255,0.1)">
      <img src="assets/iata-logo.png" alt="IATA Accredited Agent" style="height:48px;width:auto;filter:brightness(0) invert(1);opacity:0.85">
      <p style="font-size:11px;color:rgba(255,255,255,0.5);margin-top:6px;letter-spacing:0.05em;text-transform:uppercase">IATA Accredited Agent</p>
    </div>
    <div class="footer-bottom">
      <p>© 2026 HighFlyer Travel. All rights reserved.</p>
      <p>Simplified Travel — Sri Lanka</p>
    </div>
  </footer>

  <script src="js/main.js?v=13"></script>
  <script>function copyUrl(btn){navigator.clipboard.writeText(location.href).then(()=>{btn.textContent='✓ Copied!';setTimeout(()=>btn.textContent='🔗 Copy Link',2000)})}<\/script>
</body>
</html>`;
}

// ─── TEMPLATE: BLOG.JS ───────────────────────
function generateBlogJs(posts) {
  const postsJson = JSON.stringify(posts.map(p => ({
    id: p.id, title: p.title, slug: p.slug, category: p.category,
    tags: p.tags || [], image: p.image || '', imageAlt: p.imageAlt || '',
    excerpt: p.excerpt, content: p.content || '', author: p.author,
    date: p.date, published: p.published
  })), null, 2);

  return `// Generated by HighFlyer Admin Panel
// ─── SEED DATA ────────────────────────────────
const seedPosts = ${postsJson};

function initBlogData() {
  if (!localStorage.getItem('hf_posts_v3')) {
    localStorage.removeItem('hf_posts');
    localStorage.removeItem('hf_posts_v2');
    localStorage.setItem('hf_posts_v3', JSON.stringify(seedPosts));
  }
}

function getPosts() {
  return JSON.parse(localStorage.getItem('hf_posts_v3') || '[]');
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function initBlogPage() {
  const grid = document.querySelector('.blog-grid');
  const filters = document.querySelectorAll('.filter-btn');
  if (!grid) return;
  initBlogData();
  let activeCategory = 'All';
  function render() {
    const posts = getPosts().filter(p => p.published);
    const filtered = activeCategory === 'All' ? posts : posts.filter(p => p.category === activeCategory);
    if (filtered.length === 0) {
      grid.innerHTML = '<p style="text-align:center;color:var(--gray);grid-column:1/-1;padding:40px">No posts in this category yet.</p>';
      return;
    }
    grid.innerHTML = filtered.map(p => \`
      <a class="blog-card animate-in" href="blog-\${p.slug}.html" style="text-decoration:none;color:inherit">
        <img src="\${p.image || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&q=80'}" alt="\${p.imageAlt || p.title}" loading="lazy">
        <div class="blog-card-body">
          <div class="blog-meta">
            <span class="blog-category">\${p.category}</span>
            <span class="blog-date">\${formatDate(p.date)}</span>
          </div>
          <h3>\${p.title}</h3>
          <p>\${p.excerpt}</p>
        </div>
        <div class="blog-card-footer">
          <span style="font-size:13px;color:var(--gray)">By \${p.author}</span>
          <span class="read-more">Read More →</span>
        </div>
      </a>
    \`).join('');
    document.querySelectorAll('.animate-in').forEach(el => setTimeout(() => el.classList.add('visible'), 50));
  }
  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      render();
    });
  });
  render();
}

function initPostPage() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  if (!id) return;
  initBlogData();
  const posts = getPosts();
  const post = posts.find(p => p.id === id);
  if (!post) {
    document.body.innerHTML = '<div style="text-align:center;padding:100px 20px"><h2>Post not found</h2><a href="blog.html">← Back to Blog</a></div>';
    return;
  }
  if (!window.location.pathname.includes(post.slug)) {
    window.location.replace('blog-' + post.slug + '.html');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initBlogData();
  initBlogPage();
  initPostPage();
});
`;
}

// ─── TEMPLATE: SITEMAP.XML ───────────────────
function generateSitemapXml(posts) {
  const today = new Date().toISOString().split('T')[0];
  const staticPages = [
    { loc: '', changefreq: 'weekly', priority: '1.0' },
    { loc: 'about.html', changefreq: 'monthly', priority: '0.8' },
    { loc: 'services.html', changefreq: 'monthly', priority: '0.9' },
    { loc: 'destinations.html', changefreq: 'weekly', priority: '0.9' },
    { loc: 'inbound.html', changefreq: 'monthly', priority: '0.8' },
    { loc: 'blog.html', changefreq: 'daily', priority: '0.9' },
    { loc: 'contact.html', changefreq: 'monthly', priority: '0.7' },
    { loc: 'flights.html', changefreq: 'weekly', priority: '0.7' },
    { loc: 'outbound-tours.html', changefreq: 'monthly', priority: '0.7' }
  ];

  const pageUrls = staticPages.map(p => `
  <url>
    <loc>https://www.highflyertravel.com/${p.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join('');

  const postUrls = posts.map(p => `
  <url>
    <loc>https://www.highflyertravel.com/blog-${p.slug}.html</loc>
    <lastmod>${p.date}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pageUrls}

  <!-- Blog Posts -->
${postUrls}

</urlset>`;
}

// ─── TOAST ───────────────────────────────────
function showToast(msg, duration) {
  const ms = duration || 4000;
  const isWarn = msg.startsWith('⚠️');
  const toast = document.createElement('div');
  toast.textContent = msg;
  Object.assign(toast.style, {
    position: 'fixed', bottom: '24px', right: '24px',
    background: isWarn ? '#B45309' : 'var(--navy)', color: 'white',
    padding: '14px 24px', borderRadius: '8px',
    fontFamily: 'Poppins, sans-serif', fontSize: '14px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
    zIndex: '99999', opacity: '0', transition: 'opacity 0.3s',
    maxWidth: '360px', lineHeight: '1.5'
  });
  document.body.appendChild(toast);
  setTimeout(() => toast.style.opacity = '1', 10);
  setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, ms);
}

// ─── PROMOTIONS ───────────────────────────────
const PROMOS_KEY = 'hf_promos_v1';
const FORMSPREE_API_KEY_STORAGE = 'hf_formspree_api_key';
let editingPromoId = null;

function getPromos() { return JSON.parse(localStorage.getItem(PROMOS_KEY) || '[]'); }
function savePromos(p) { localStorage.setItem(PROMOS_KEY, JSON.stringify(p)); }

function renderPromosPanel() {
  const promos = getPromos();
  const count = document.getElementById('stat-promos');
  if (count) count.textContent = promos.filter(p => p.active).length;
  const tbody = document.getElementById('promos-table-body');
  if (!tbody) return;
  const now = new Date();
  tbody.innerHTML = promos.map(p => {
    const expired = p.endDate && new Date(p.endDate + 'T23:59:59') < now;
    const statusClass = !p.active ? 'status-draft' : expired ? 'status-draft' : 'status-published';
    const statusText = !p.active ? 'Inactive' : expired ? 'Expired' : 'Active';
    return `<tr>
      <td><strong style="font-size:14px">${p.title}</strong><br><span style="font-size:12px;color:var(--gray)">${p.tagline || ''}</span></td>
      <td><span style="background:#EEF0FD;color:#3B4FE4;padding:3px 10px;border-radius:50px;font-size:12px;font-weight:600">${p.badge || '—'}</span></td>
      <td>${p.endDate ? formatDate(p.endDate) : '—'}</td>
      <td><span class="status-badge ${statusClass}">${statusText}</span></td>
      <td><div class="table-actions">
        <button class="table-btn table-btn-edit" onclick="editPromo('${p.id}')">Edit</button>
        <button class="table-btn table-btn-delete" onclick="deletePromo('${p.id}')">Delete</button>
      </div></td>
    </tr>`;
  }).join('') || '<tr><td colspan="5" style="text-align:center;color:var(--gray);padding:30px">No promotions yet. Click <strong>+ New Promotion</strong> to create your first deal.</td></tr>';
}

function showPromoEditor(promo) {
  const editor = document.getElementById('promo-editor');
  if (!editor) return;
  editor.style.display = 'block';
  editingPromoId = promo ? promo.id : null;
  document.getElementById('promo-editor-heading').textContent = promo ? 'Edit Promotion' : 'New Promotion';
  document.getElementById('promo-title-input').value = promo?.title || '';
  document.getElementById('promo-tagline-input').value = promo?.tagline || '';
  document.getElementById('promo-badge-input').value = promo?.badge || '✈️ Hot Deal';
  document.getElementById('promo-cta-text-input').value = promo?.ctaText || 'Book Now';
  const ctaLinkEl = document.getElementById('promo-cta-link-input');
  if (ctaLinkEl) ctaLinkEl.value = promo?.ctaLink || 'contact.html';
  document.getElementById('promo-bg-input').value = promo?.bgColor || '#1a2460';
  document.getElementById('promo-start-input').value = promo?.startDate || new Date().toISOString().split('T')[0];
  document.getElementById('promo-end-input').value = promo?.endDate || '';
  document.getElementById('promo-active-input').checked = promo ? promo.active !== false : true;
  editor.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function hidePromoEditor() {
  const editor = document.getElementById('promo-editor');
  if (editor) editor.style.display = 'none';
  editingPromoId = null;
}

function savePromoForm() {
  const title = document.getElementById('promo-title-input')?.value.trim();
  if (!title) { alert('Please enter a promotion title.'); return; }
  const startDate = document.getElementById('promo-start-input')?.value || '';
  const endDate = document.getElementById('promo-end-input')?.value || '';
  if (startDate && endDate && endDate < startDate) {
    alert('End date cannot be earlier than the start date.');
    document.getElementById('promo-end-input').focus();
    return;
  }
  const promos = getPromos();
  const data = {
    id: editingPromoId || 'promo-' + Date.now(),
    title,
    tagline: document.getElementById('promo-tagline-input')?.value.trim() || '',
    badge: document.getElementById('promo-badge-input')?.value.trim() || '',
    ctaText: document.getElementById('promo-cta-text-input')?.value.trim() || '',
    ctaLink: document.getElementById('promo-cta-link-input')?.value || 'contact.html',
    bgColor: document.getElementById('promo-bg-input')?.value || '#1a2460',
    startDate,
    endDate,
    active: document.getElementById('promo-active-input')?.checked !== false
  };
  const idx = promos.findIndex(p => p.id === data.id);
  if (idx > -1) promos[idx] = data; else promos.unshift(data);
  savePromos(promos);
  hidePromoEditor();
  renderPromosPanel();
  showToast('Promotion saved! Click "Publish to Site" to push it live.');
}

function editPromo(id) {
  const promo = getPromos().find(p => p.id === id);
  if (promo) showPromoEditor(promo);
}

function deletePromo(id) {
  if (!confirm('Delete this promotion?')) return;
  savePromos(getPromos().filter(p => p.id !== id));
  renderPromosPanel();
  showToast('Promotion deleted.');
}

async function publishPromosToGitHub() {
  const token = getGithubToken();
  if (!token) { showToast('No GitHub token. Add one in Settings.'); showPanel('settings'); return; }
  const promosJs = generatePromosJs(getPromos());
  showProgress('Publishing promotions…', 10);
  try {
    for (let i = 0; i < GITHUB_REPOS.length; i++) {
      showProgress('Pushing to ' + GITHUB_REPOS[i].split('/')[1] + '…', 20 + i * 40);
      await pushFileToRepo(GITHUB_REPOS[i], 'js/promos.js', promosJs, 'feat(promo): update promotions', token);
    }
    showProgress('Done!', 100);
    setTimeout(() => { hideProgress(); showToast('Promotions published! Live in ~5 minutes.'); }, 800);
  } catch (err) {
    hideProgress();
    showToast('Publish failed: ' + err.message);
  }
}

function generatePromosJs(promos) {
  const data = JSON.stringify(promos.filter(p => p.active), null, 2);
  return `// HighFlyer Travel — Promotions Bar
// Generated ${new Date().toISOString().split('T')[0]} by Admin Panel
var hfActivePromos = ${data};

(function(){
  if(!hfActivePromos||!hfActivePromos.length)return;
  var now=new Date(),promo=null;
  for(var i=0;i<hfActivePromos.length;i++){
    var p=hfActivePromos[i];
    if(!p.active)continue;
    if(p.endDate&&new Date(p.endDate+'T23:59:59')<now)continue;
    if(p.startDate&&new Date(p.startDate+'T00:00:00')>now)continue;
    promo=p;break;
  }
  if(!promo)return;
  if(sessionStorage.getItem('hf_pd_'+promo.id))return;
  var s=document.createElement('style');
  s.textContent='#hf-promo-bar{display:flex;align-items:center;justify-content:center;gap:12px;padding:10px 50px 10px 20px;font-family:Poppins,sans-serif;font-size:13px;line-height:1.4;position:relative;flex-wrap:wrap}.hf-pb{background:#F5A623;color:#1a2460;font-weight:800;font-size:11px;padding:3px 10px;border-radius:50px;white-space:nowrap}.hf-pc{font-weight:700;text-decoration:underline;white-space:nowrap;transition:opacity .2s}.hf-pc:hover{opacity:.75}.hf-px{position:absolute;right:14px;top:50%;transform:translateY(-50%);background:none;border:none;font-size:22px;cursor:pointer;line-height:1;opacity:.7;padding:4px 8px}.hf-px:hover{opacity:1}';
  document.head.appendChild(s);
  var fg=promo.fgColor||'#ffffff';
  var bar=document.createElement('div');
  bar.id='hf-promo-bar';
  bar.style.background=promo.bgColor||'#1a2460';
  bar.style.color=fg;
  var html='';
  if(promo.badge)html+='<span class="hf-pb">'+promo.badge+'</span>';
  html+='<span>'+promo.title+(promo.tagline?' &mdash; '+promo.tagline:'')+'</span>';
  if(promo.ctaText&&promo.ctaLink)html+='<a href="'+promo.ctaLink+'" class="hf-pc" style="color:'+fg+'">'+promo.ctaText+' &rarr;</a>';
  html+='<button class="hf-px" style="color:'+fg+'" aria-label="Dismiss">&times;</button>';
  bar.innerHTML=html;
  bar.querySelector('.hf-px').addEventListener('click',function(){sessionStorage.setItem('hf_pd_'+promo.id,'1');bar.remove();});
  document.body.prepend(bar);
})();
`;
}

// ─── ENQUIRIES ────────────────────────────────
function getFormspreeApiKey() { return localStorage.getItem(FORMSPREE_API_KEY_STORAGE) || ''; }

function saveFormspreeKey() {
  const key = document.getElementById('formspree-api-key')?.value.trim() || '';
  localStorage.setItem(FORMSPREE_API_KEY_STORAGE, key);
  showToast(key ? 'Formspree API key saved.' : 'API key removed.');
}

async function fetchEnquiries() {
  const apiKey = getFormspreeApiKey();
  if (!apiKey) { showToast('Enter your Formspree API key first.'); return; }
  const btn = document.getElementById('fetch-enquiries-btn');
  if (btn) btn.textContent = 'Fetching…';
  try {
    const r = await fetch('https://formspree.io/api/0/forms/xbgonayn/submissions', {
      headers: { Authorization: 'Bearer ' + apiKey, Accept: 'application/json' }
    });
    if (!r.ok) throw new Error('API error ' + r.status + ': Check your API key.');
    const json = await r.json();
    const submissions = json.submissions || json.data || [];
    renderEnquiriesTable(submissions);
    if (btn) btn.textContent = 'Refresh';
    showToast('Loaded ' + submissions.length + ' enquiries.');
  } catch (e) {
    showToast('Failed: ' + e.message);
    if (btn) btn.textContent = 'Fetch Enquiries';
  }
}

function renderEnquiriesTable(submissions) {
  const tbody = document.getElementById('enquiries-table-body');
  const count = document.getElementById('enquiries-count');
  if (!tbody) return;
  if (count) count.textContent = submissions.length + ' submission' + (submissions.length !== 1 ? 's' : '');
  if (!submissions.length) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--gray);padding:30px">No submissions found.</td></tr>';
    return;
  }
  tbody.innerHTML = submissions.map(s => {
    const date = s._date ? new Date(s._date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—';
    const name = s.name || s.Name || '—';
    const email = s.email || s.Email || '—';
    const subject = s.subject || s.Subject || s._replyto || '—';
    const msg = (s.message || s.Message || '').substring(0, 90);
    return `<tr>
      <td><strong>${name}</strong></td>
      <td><a href="mailto:${email}" style="color:var(--navy)">${email}</a></td>
      <td>${subject}</td>
      <td style="font-size:13px;color:var(--gray)">${msg}${msg.length >= 90 ? '…' : ''}</td>
      <td style="white-space:nowrap">${date}</td>
    </tr>`;
  }).join('');
}

function loadEnquiriesSettings() {
  const keyInput = document.getElementById('formspree-api-key');
  if (keyInput) keyInput.value = getFormspreeApiKey();
}

// ─── ANALYTICS ────────────────────────────────
const GA_ID_KEY = 'hf_ga_id';
const LOOKER_URL_KEY = 'hf_looker_url';

function getGaId() { return localStorage.getItem(GA_ID_KEY) || ''; }
function getLookerUrl() { return localStorage.getItem(LOOKER_URL_KEY) || ''; }

function loadAnalyticsSettings() {
  const gaId = getGaId();
  const lookerUrl = getLookerUrl();

  // GA4 ID view toggle
  const gaIdSaved = document.getElementById('ga-id-saved-view');
  const gaIdEdit = document.getElementById('ga-id-edit-view');
  const gaIdDisplay = document.getElementById('ga-id-display');
  const gaIdInput = document.getElementById('ga-id-input');
  if (gaId) {
    if (gaIdSaved) gaIdSaved.style.display = 'block';
    if (gaIdEdit) gaIdEdit.style.display = 'none';
    if (gaIdDisplay) gaIdDisplay.textContent = gaId;
    if (gaIdInput) gaIdInput.value = '';
  } else {
    if (gaIdSaved) gaIdSaved.style.display = 'none';
    if (gaIdEdit) gaIdEdit.style.display = 'block';
    if (gaIdInput) gaIdInput.value = '';
  }

  // Looker URL view toggle
  const lookerSaved = document.getElementById('looker-saved-view');
  const lookerEdit = document.getElementById('looker-edit-view');
  const lookerDisplay = document.getElementById('looker-url-display');
  const lookerInput = document.getElementById('looker-url-input');
  if (lookerUrl) {
    if (lookerSaved) lookerSaved.style.display = 'block';
    if (lookerEdit) lookerEdit.style.display = 'none';
    if (lookerDisplay) lookerDisplay.textContent = lookerUrl;
    if (lookerInput) lookerInput.value = '';
  } else {
    if (lookerSaved) lookerSaved.style.display = 'none';
    if (lookerEdit) lookerEdit.style.display = 'block';
    if (lookerInput) lookerInput.value = '';
  }

  renderLookerEmbed();
}

function showGaIdEdit() {
  document.getElementById('ga-id-saved-view').style.display = 'none';
  document.getElementById('ga-id-edit-view').style.display = 'block';
  setTimeout(() => document.getElementById('ga-id-input')?.focus(), 50);
}

function showLookerEdit() {
  document.getElementById('looker-saved-view').style.display = 'none';
  document.getElementById('looker-edit-view').style.display = 'block';
  setTimeout(() => document.getElementById('looker-url-input')?.focus(), 50);
}

function saveAnalyticsSettings() {
  const id = document.getElementById('ga-id-input')?.value.trim() || '';
  const looker = document.getElementById('looker-url-input')?.value.trim() || '';
  if (id && !id.startsWith('G-')) { showToast('GA4 Measurement ID should start with G-'); return; }
  if (id) localStorage.setItem(GA_ID_KEY, id);
  if (looker) localStorage.setItem(LOOKER_URL_KEY, looker);
  showToast('Analytics settings saved.');
  loadAnalyticsSettings();
  renderLookerEmbed();
}

function renderLookerEmbed() {
  const url = getLookerUrl();
  const wrap = document.getElementById('looker-embed-wrap');
  if (!wrap) return;
  if (!url) {
    wrap.innerHTML = '<div style="text-align:center;padding:48px 20px;color:var(--gray)"><p style="font-size:14px">No Looker Studio report linked yet.</p><p style="font-size:12px;margin-top:4px">Create a report at <a href="https://lookerstudio.google.com" target="_blank" style="color:var(--navy)">lookerstudio.google.com</a> → Share → Embed → paste the embed URL above.</p></div>';
    return;
  }
  wrap.innerHTML = `<iframe src="${url}" frameborder="0" style="width:100%;height:520px;border-radius:12px" allowfullscreen sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"></iframe>`;
}

async function publishAnalyticsToGitHub() {
  const id = document.getElementById('ga-id-input')?.value.trim() || getGaId();
  if (!id) { showToast('Enter your GA4 Measurement ID first.'); return; }
  if (!id.startsWith('G-')) { showToast('GA4 ID should start with G-'); return; }
  const token = getGithubToken();
  if (!token) { showToast('No GitHub token. Add one in Settings.'); showPanel('settings'); return; }
  localStorage.setItem(GA_ID_KEY, id);
  const analyticsJs = generateAnalyticsJs(id);
  showProgress('Publishing analytics tracking…', 10);
  try {
    for (let i = 0; i < GITHUB_REPOS.length; i++) {
      showProgress('Pushing to ' + GITHUB_REPOS[i].split('/')[1] + '…', 20 + i * 40);
      await pushFileToRepo(GITHUB_REPOS[i], 'js/analytics.js', analyticsJs, 'feat(analytics): add GA4 tracking', token);
    }
    showProgress('Done!', 100);
    setTimeout(() => { hideProgress(); showToast('Analytics tracking live in ~5 minutes! Add the script tag to your pages.'); }, 800);
  } catch (err) {
    hideProgress();
    showToast('Publish failed: ' + err.message);
  }
}

function generateAnalyticsJs(gaId) {
  return `// HighFlyer Travel — Analytics
// GA4 Measurement ID: ${gaId}
// Generated ${new Date().toISOString().split('T')[0]} by Admin Panel
(function(){
  var id='${gaId}';
  var s=document.createElement('script');
  s.src='https://www.googletagmanager.com/gtag/js?id='+id;
  s.async=true;
  document.head.appendChild(s);
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments);}
  window.gtag=gtag;
  gtag('js',new Date());
  gtag('config',id,{send_page_view:true});

  document.addEventListener('DOMContentLoaded',function(){
    // WhatsApp FAB & links
    document.querySelectorAll('a[href*="wa.me"]').forEach(function(el){
      el.addEventListener('click',function(){gtag('event','whatsapp_click',{event_category:'CTA',event_label:document.title});});
    });
    // Call button
    document.querySelectorAll('a[href^="tel:"]').forEach(function(el){
      el.addEventListener('click',function(){gtag('event','call_click',{event_category:'CTA',event_label:document.title});});
    });
    // Email links
    document.querySelectorAll('a[href^="mailto:"]').forEach(function(el){
      el.addEventListener('click',function(){gtag('event','email_click',{event_category:'CTA',event_label:document.title});});
    });
    // Quote / Contact CTAs
    document.querySelectorAll('.btn-gold,.btn-cta,a[href*="contact"]').forEach(function(el){
      el.addEventListener('click',function(){gtag('event','cta_click',{event_category:'CTA',event_label:(el.textContent||'').trim().substring(0,50)});});
    });
    // Blog read-more
    document.querySelectorAll('.read-more,a[href^="blog-"]').forEach(function(el){
      el.addEventListener('click',function(){gtag('event','blog_click',{event_category:'Blog',event_label:(el.closest('[href]')||el).getAttribute('href')||''});});
    });
  });
})();
`;
}

// ─── INIT ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.admin-nav-item').forEach(item => {
    item.addEventListener('click', () => showPanel(item.dataset.panel));
  });

  const imageInput = document.getElementById('post-image');
  if (imageInput) {
    imageInput.addEventListener('input', () => updateImagePreview(imageInput.value.trim()));
  }

  showPanel('dashboard');
});
