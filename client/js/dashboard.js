document.addEventListener('DOMContentLoaded', () => {
    // Auth Check
    const token = localStorage.getItem('token');
    if (!token || token === 'undefined') {
        window.location.href = 'login.html';
        return;
    }

    let user = {};
    try {
        const userStr = localStorage.getItem('user');
        if (userStr && userStr !== 'undefined') {
            user = JSON.parse(userStr);
        } else {
            throw new Error("User data missing");
        }
    } catch(e) {
        window.location.href = 'login.html';
        return;
    }

    // Initialize UI Elements
    document.getElementById('user-name').textContent = user.name;
    document.getElementById('user-role').textContent = user.role;
    document.getElementById('user-initial').textContent = user.name.charAt(0).toUpperCase();

    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const html = document.documentElement;
    const themeIcon = document.getElementById('theme-icon');

    // Default to dark mode if we want the sleek look or check localStorage
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        html.classList.add('dark');
        themeIcon.setAttribute('data-feather', 'sun');
    } else {
        html.classList.remove('dark');
        themeIcon.setAttribute('data-feather', 'moon');
    }
    feather.replace();

    themeToggle.addEventListener('click', () => {
        html.classList.toggle('dark');
        const isDark = html.classList.contains('dark');
        localStorage.theme = isDark ? 'dark' : 'light';
        themeIcon.setAttribute('data-feather', isDark ? 'sun' : 'moon');
        feather.replace();
    });

    // Mobile Sidebar Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const sidebar = document.getElementById('sidebar');
    let isMobileOpen = false;

    mobileMenuBtn.addEventListener('click', () => {
        isMobileOpen = !isMobileOpen;
        if (isMobileOpen) {
            sidebar.classList.remove('hidden');
            sidebar.classList.add('absolute', 'w-64', 'shadow-2xl');
        } else {
            sidebar.classList.add('hidden');
            sidebar.classList.remove('absolute', 'shadow-2xl');
        }
    });

    // Logout
    document.getElementById('logout-btn').addEventListener('click', () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = 'login.html';
    });

    // Navigation and Tab Switching
    const navLinks = document.querySelectorAll('.sidebar-link');
    const contentArea = document.getElementById('content-area');
    const pageTitle = document.getElementById('page-title');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            navLinks.forEach(l => l.classList.remove('active', 'bg-indigo-500/20', 'border-l-4', 'border-indigo-400', 'text-indigo-300'));
            
            link.classList.add('active', 'bg-indigo-500/20', 'border-l-4', 'border-indigo-400', 'text-indigo-300');
            
            const tab = link.getAttribute('data-tab');
            pageTitle.textContent = link.querySelector('span').textContent;
            
            if(window.innerWidth < 768) {
                sidebar.classList.add('hidden');
                isMobileOpen = false;
            }

            loadTabContent(tab);
        });
    });

    // Modal Utility Functions
    const modalContainer = document.getElementById('modal-container');
    
    window.closeModal = function() {
        modalContainer.innerHTML = '';
    }

    // Shared Helper functions
    const renderTable = (headers, rows, actionBtn = '') => `
        <div class="mb-4 flex justify-between items-center">
            <h2 class="text-xl font-bold">Records</h2>
            ${actionBtn}
        </div>
        <div class="glass-card overflow-x-auto rounded-lg">
            <table class="data-table w-full text-left border-collapse">
                <thead>
                    <tr class="bg-indigo-500/10 text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        ${headers.map(h => `<th class="p-4 border-b border-gray-200 dark:border-gray-700">${h}</th>`).join('')}
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
                    ${rows}
                </tbody>
            </table>
        </div>
    `;

    // Render Tab Content
    async function loadTabContent(tab) {
        contentArea.innerHTML = '<div class="flex justify-center p-12"><div class="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div></div>';
        try {
            if (tab === 'overview') renderOverview();
            else if (tab === 'cases') renderCases();
            else if (tab === 'firs') renderFIRs();
            else if (tab === 'hearings') renderHearings();
            else if (tab === 'evidence') renderEvidence();
            else if (tab === 'judgments') renderJudgments();
            else if (tab === 'notifications') renderNotifications();
        } catch (error) {
            contentArea.innerHTML = `<div class="bg-red-500/10 text-red-500 p-4 rounded-lg">Error loading data: ${error.message}</div>`;
        }
    }

    // --- Tab Renderers ---

    async function renderOverview() {
        try {
            const casesRes = await api.cases.getAll();
            const firsRes = await api.firs.getAll();
            const hearingsRes = await api.hearings.getAll();

            const cases = Array.isArray(casesRes) ? casesRes : (casesRes.data || []);
            const firs = Array.isArray(firsRes) ? firsRes : (firsRes.data || []);
            const hearings = Array.isArray(hearingsRes) ? hearingsRes : (hearingsRes.data || []);

            contentArea.innerHTML = `
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div class="glass-card p-6 border-l-4 border-indigo-500">
                        <div class="flex justify-between items-center">
                            <div>
                                <p class="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Total Cases</p>
                                <h3 class="text-3xl font-bold text-indigo-500">${cases.length}</h3>
                            </div>
                            <div class="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center">
                                <i data-feather="briefcase" class="text-indigo-500"></i>
                            </div>
                        </div>
                    </div>
                    
                    <div class="glass-card p-6 border-l-4 border-emerald-500">
                        <div class="flex justify-between items-center">
                            <div>
                                <p class="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Total FIRs</p>
                                <h3 class="text-3xl font-bold text-emerald-500">${firs.length}</h3>
                            </div>
                            <div class="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                                <i data-feather="file-text" class="text-emerald-500"></i>
                            </div>
                        </div>
                    </div>
                    
                    <div class="glass-card p-6 border-l-4 border-amber-500">
                        <div class="flex justify-between items-center">
                            <div>
                                <p class="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Upcoming Hearings</p>
                                <h3 class="text-3xl font-bold text-amber-500">${hearings.length}</h3>
                            </div>
                            <div class="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center">
                                <i data-feather="calendar" class="text-amber-500"></i>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="glass-card p-6">
                    <h2 class="text-xl font-bold mb-4">Welcome to Smart Court, ${user.name}</h2>
                    <p class="text-[var(--text-muted)]">Use the sidebar to navigate through your role-specific dashboard. You can manage cases, evidence, FIRs, and more depending on your permissions.</p>
                </div>
            `;
            feather.replace();
        } catch(e) {
            contentArea.innerHTML = `<p class="text-red-500">Failed to load overview data.</p>`;
        }
    }

    async function renderCases() {
        const response = await api.cases.getAll();
        const cases = Array.isArray(response) ? response : (response.data || []);
        
        let actionBtn = '';
        if (user.role === 'lawyer') {
            actionBtn = `<button class="btn btn-primary" onclick="window.showFileCaseModal()"><i data-feather="plus"></i> File New Case</button>`;
        }

        if (cases.length === 0) {
            contentArea.innerHTML = `${actionBtn} <p class="mt-4 text-[var(--text-muted)]">No cases found.</p>`;
            if (user.role === 'lawyer') feather.replace();
            return;
        }

        let tableRows = cases.map(c => {
            let actions = '';
            if (user.role === 'judge') {
                if (c.status === 'pending') {
                    actions += `<button class="px-3 py-1 bg-green-500/20 text-green-600 rounded hover:bg-green-500/30 text-xs font-semibold mr-2 transition-colors" onclick="window.approveCase('${c._id}')">Approve</button>`;
                }
            }

            return `
            <tr class="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                <td class="p-4">${c.caseNumber}</td>
                <td class="p-4 font-medium">${c.title}</td>
                <td class="p-4"><span class="px-2 py-1 bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300 rounded text-xs font-semibold">${c.type}</span></td>
                <td class="p-4">
                    <span class="px-2 py-1 rounded text-xs font-semibold ${
                        c.status === 'active' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' :
                        c.status === 'closed' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' :
                        'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                    }">${c.status}</span>
                </td>
                <td class="p-4">${c.filedBy ? c.filedBy.name : 'Unknown'}</td>
                <td class="p-4">${new Date(c.createdAt).toLocaleDateString()}</td>
                <td class="p-4">${actions}</td>
            </tr>
            `;
        }).join('');

        contentArea.innerHTML = renderTable(['Case Number', 'Title', 'Type', 'Status', 'Lawyer', 'Date Filed', 'Actions'], tableRows, actionBtn);
        feather.replace();
    }

    async function renderFIRs() {
        const response = await api.firs.getAll();
        const firs = Array.isArray(response) ? response : (response.data || []);
        
        let actionBtn = '';
        if (user.role === 'police') {
            actionBtn = `<button class="btn btn-primary" onclick="window.showRegisterFirModal()"><i data-feather="plus"></i> Register FIR</button>`;
        }

        if (firs.length === 0) {
            contentArea.innerHTML = `${actionBtn} <p class="mt-4 text-[var(--text-muted)]">No FIRs found.</p>`;
            if (user.role === 'police') feather.replace();
            return;
        }

        let tableRows = firs.map(f => {
            let actions = '';
            if (user.role === 'police') {
                actions = `<button class="px-3 py-1 bg-red-500/20 text-red-600 rounded hover:bg-red-500/30 text-xs font-semibold transition-colors" onclick="window.deleteFir('${f._id}')">Delete</button>`;
            }
            return `
            <tr class="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                <td class="p-4">${f.firNumber}</td>
                <td class="p-4 font-medium">${f.complainantName}</td>
                <td class="p-4 text-sm text-[var(--text-muted)]">${f.description.substring(0, 40)}...</td>
                <td class="p-4"><span class="px-2 py-1 bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 rounded text-xs font-semibold">${f.status}</span></td>
                <td class="p-4">${new Date(f.dateOfIncident).toLocaleDateString()}</td>
                <td class="p-4">${actions}</td>
            </tr>
            `;
        }).join('');

        contentArea.innerHTML = renderTable(['FIR Number', 'Complainant', 'Description', 'Status', 'Date of Incident', 'Actions'], tableRows, actionBtn);
        feather.replace();
    }

    async function renderHearings() {
        const response = await api.hearings.getAll();
        const hearings = Array.isArray(response) ? response : (response.data || []);
        
        let actionBtn = '';
        if (user.role === 'judge') {
            actionBtn = `<button class="btn btn-primary" onclick="window.showScheduleHearingModal()"><i data-feather="calendar"></i> Schedule Hearing</button>`;
        }

        if (hearings.length === 0) {
            contentArea.innerHTML = `${actionBtn} <p class="mt-4 text-[var(--text-muted)]">No hearings found.</p>`;
            if (user.role === 'judge') feather.replace();
            return;
        }

        let tableRows = hearings.map(h => `
            <tr class="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                <td class="p-4 font-medium">${h.caseId ? h.caseId.caseNumber : 'Unknown'}</td>
                <td class="p-4">${new Date(h.date).toLocaleString()}</td>
                <td class="p-4"><span class="px-2 py-1 bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300 rounded text-xs font-semibold">${h.status}</span></td>
                <td class="p-4">${h.meetingLink ? `<a href="${h.meetingLink}" target="_blank" class="text-indigo-500 hover:text-indigo-400 font-medium inline-flex items-center gap-1"><i data-feather="video" class="w-4 h-4"></i> Join</a>` : 'N/A'}</td>
            </tr>
        `).join('');

        contentArea.innerHTML = renderTable(['Case Number', 'Date', 'Status', 'Meeting Link'], tableRows, actionBtn);
        feather.replace();
    }

    async function renderEvidence() {
        const response = await api.evidence.getAll();
        const evidence = Array.isArray(response) ? response : (response.data || []);
        
        let actionBtn = '';
        if (user.role === 'police' || user.role === 'lawyer') {
            actionBtn = `<button class="btn btn-primary" onclick="window.showUploadEvidenceModal()"><i data-feather="upload-cloud"></i> Upload Evidence</button>`;
        }

        if (evidence.length === 0) {
            contentArea.innerHTML = `${actionBtn} <p class="mt-4 text-[var(--text-muted)]">No evidence found.</p>`;
            feather.replace();
            return;
        }

        let tableRows = evidence.map(e => {
            let actions = '';
            if (user.role === 'judge') {
                if (e.status !== 'verified') {
                    actions += `<button class="px-3 py-1 bg-green-500/20 text-green-600 rounded hover:bg-green-500/30 text-xs font-semibold transition-colors" onclick="window.verifyEvidence('${e._id}')">Verify</button>`;
                }
            } else if (user.role === 'police' || user.role === 'lawyer') {
                actions += `<button class="px-3 py-1 bg-red-500/20 text-red-600 rounded hover:bg-red-500/30 text-xs font-semibold transition-colors" onclick="window.deleteEvidence('${e._id}')">Delete</button>`;
            }

            let reference = 'Unknown';
            if (e.caseId) reference = 'Case: ' + e.caseId.caseNumber;
            else if (e.firId) reference = 'FIR: ' + e.firId.firNumber;

            return `
            <tr class="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                <td class="p-4 font-medium">${e.title}</td>
                <td class="p-4">${reference}</td>
                <td class="p-4">
                    <span class="px-2 py-1 rounded text-xs font-semibold ${
                        e.status === 'verified' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                    }">${e.status}</span>
                </td>
                <td class="p-4"><a href="#" onclick="window.viewProtectedEvidence('${e._id}')" class="text-indigo-500 hover:text-indigo-400 font-medium inline-flex items-center gap-1"><i data-feather="lock" class="w-4 h-4"></i> View</a></td>
                <td class="p-4">${actions}</td>
            </tr>
            `;
        }).join('');

        contentArea.innerHTML = renderTable(['Title', 'Reference', 'Status', 'File', 'Actions'], tableRows, actionBtn);
        feather.replace();
    }

    async function renderJudgments() {
        const response = await api.judgments.getAll();
        const judgments = Array.isArray(response) ? response : (response.data || []);
        
        let actionBtn = '';
        if (user.role === 'judge') {
            actionBtn = `<button class="btn btn-primary" onclick="window.showUploadJudgmentModal()"><i data-feather="upload"></i> Upload Judgment</button>`;
        }

        if (judgments.length === 0) {
            contentArea.innerHTML = `${actionBtn} <p class="mt-4 text-[var(--text-muted)]">No judgments found.</p>`;
            feather.replace();
            return;
        }

        let tableRows = judgments.map(j => `
            <tr class="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                <td class="p-4 font-medium">${j.title}</td>
                <td class="p-4">${j.caseId ? j.caseId.caseNumber : 'Unknown'}</td>
                <td class="p-4">${new Date(j.createdAt).toLocaleDateString()}</td>
                <td class="p-4"><a href="${j.fileUrl}" target="_blank" class="text-indigo-500 hover:text-indigo-400 font-medium inline-flex items-center gap-1"><i data-feather="download" class="w-4 h-4"></i> Download</a></td>
            </tr>
        `).join('');

        contentArea.innerHTML = renderTable(['Title', 'Case Number', 'Date', 'File'], tableRows, actionBtn);
        feather.replace();
    }

    async function renderNotifications() {
        const response = await api.notifications.getAll();
        const notifications = Array.isArray(response) ? response : (response.data || []);
        
        if (notifications.length === 0) {
            contentArea.innerHTML = `<h2 class="text-xl font-bold mb-4">Notifications</h2><p class="text-[var(--text-muted)]">No notifications.</p>`;
            return;
        }

        let listHtml = notifications.map(n => `
            <div class="glass-card p-4 mb-3 flex justify-between items-center ${n.read ? 'opacity-75' : 'border-l-4 border-indigo-500'}">
                <div>
                    <h4 class="font-bold text-sm mb-1">${n.title}</h4>
                    <p class="text-sm text-[var(--text-muted)]">${n.message}</p>
                    <span class="text-xs text-gray-400 mt-2 block">${new Date(n.createdAt).toLocaleString()}</span>
                </div>
                ${!n.read ? `<button class="text-xs bg-indigo-500/10 text-indigo-500 px-3 py-1 rounded hover:bg-indigo-500/20 transition-colors font-semibold" onclick="window.markNotificationRead('${n._id}')">Mark Read</button>` : ''}
            </div>
        `).join('');

        contentArea.innerHTML = `
            <h2 class="text-xl font-bold mb-4">Notifications</h2>
            <div class="max-w-3xl">${listHtml}</div>
        `;
        feather.replace();
    }

    // --- Action Handlers (Attached to window so inline onclick works) ---

    // Lawyer: File Case
    window.showFileCaseModal = function() {
        const modalHtml = `
            <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-opacity">
                <div class="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
                    <div class="p-6 border-b border-[var(--border-color)] flex justify-between items-center">
                        <h3 class="text-xl font-bold">File New Case</h3>
                        <button onclick="window.closeModal()" class="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"><i data-feather="x"></i></button>
                    </div>
                    <div class="p-6 overflow-y-auto">
                        <form id="file-case-form" class="space-y-4">
                            <div>
                                <label class="form-label">Case Title</label>
                                <input type="text" id="case-title" class="form-input" required>
                            </div>
                            <div>
                                <label class="form-label">Case Type</label>
                                <select id="case-type" class="form-input bg-transparent" required>
                                    <option value="civil" class="text-black">Civil</option>
                                    <option value="criminal" class="text-black">Criminal</option>
                                    <option value="family" class="text-black">Family</option>
                                </select>
                            </div>
                            <div>
                                <label class="form-label">Description</label>
                                <textarea id="case-desc" class="form-input" rows="4" required></textarea>
                            </div>
                            <div class="pt-4 flex justify-end gap-3 border-t border-[var(--border-color)]">
                                <button type="button" onclick="window.closeModal()" class="btn btn-outline">Cancel</button>
                                <button type="submit" class="btn btn-primary">Submit Case</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;
        modalContainer.innerHTML = modalHtml;
        feather.replace();

        document.getElementById('file-case-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = e.target.querySelector('button[type="submit"]');
            btn.innerHTML = 'Submitting...'; btn.disabled = true;
            try {
                await api.cases.create({
                    title: document.getElementById('case-title').value,
                    type: document.getElementById('case-type').value,
                    description: document.getElementById('case-desc').value
                });
                closeModal();
                loadTabContent('cases');
            } catch (err) {
                alert(err.message);
                btn.innerHTML = 'Submit Case'; btn.disabled = false;
            }
        });
    }

    // Judge: Approve Case
    window.approveCase = async function(id) {
        if(confirm("Approve this case?")) {
            try {
                await api.cases.updateStatus(id, 'active');
                loadTabContent('cases');
            } catch(e) { alert(e.message); }
        }
    }

    // Police: Register FIR
    window.showRegisterFirModal = function() {
        const modalHtml = `
            <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-opacity">
                <div class="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
                    <div class="p-6 border-b border-[var(--border-color)] flex justify-between items-center">
                        <h3 class="text-xl font-bold">Register FIR</h3>
                        <button onclick="window.closeModal()" class="text-gray-500 hover:text-gray-700"><i data-feather="x"></i></button>
                    </div>
                    <div class="p-6 overflow-y-auto">
                        <form id="register-fir-form" class="space-y-4">
                            <div>
                                <label class="form-label">Complainant Name</label>
                                <input type="text" id="fir-name" class="form-input" required>
                            </div>
                            <div>
                                <label class="form-label">Date of Incident</label>
                                <input type="date" id="fir-date" class="form-input" required>
                            </div>
                            <div>
                                <label class="form-label">Location</label>
                                <input type="text" id="fir-location" class="form-input" required>
                            </div>
                            <div>
                                <label class="form-label">Description</label>
                                <textarea id="fir-desc" class="form-input" rows="4" required></textarea>
                            </div>
                            <div class="pt-4 flex justify-end gap-3 border-t border-[var(--border-color)]">
                                <button type="button" onclick="window.closeModal()" class="btn btn-outline">Cancel</button>
                                <button type="submit" class="btn btn-primary">Register</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;
        modalContainer.innerHTML = modalHtml;
        feather.replace();

        document.getElementById('register-fir-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = e.target.querySelector('button[type="submit"]');
            btn.innerHTML = 'Registering...'; btn.disabled = true;
            try {
                await api.firs.create({
                    complainantName: document.getElementById('fir-name').value,
                    dateOfIncident: document.getElementById('fir-date').value,
                    location: document.getElementById('fir-location').value,
                    description: document.getElementById('fir-desc').value
                });
                closeModal();
                loadTabContent('firs');
            } catch (err) {
                alert(err.message);
                btn.innerHTML = 'Register'; btn.disabled = false;
            }
        });
    }

    // Police: Delete FIR
    window.deleteFir = async function(id) {
        if(confirm("Delete this FIR?")) {
            try {
                await api.firs.delete(id);
                loadTabContent('firs');
            } catch(e) { alert(e.message); }
        }
    }

    // Judge: Schedule Hearing
    window.showScheduleHearingModal = async function() {
        // Fetch cases for dropdown
        let cases = [];
        try {
            const res = await api.cases.getAll();
            cases = Array.isArray(res) ? res : (res.data || []);
        } catch(e) {}

        const modalHtml = `
            <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-opacity">
                <div class="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
                    <div class="p-6 border-b border-[var(--border-color)] flex justify-between items-center">
                        <h3 class="text-xl font-bold">Schedule Hearing</h3>
                        <button onclick="window.closeModal()" class="text-gray-500 hover:text-gray-700"><i data-feather="x"></i></button>
                    </div>
                    <div class="p-6 overflow-y-auto">
                        <form id="schedule-hearing-form" class="space-y-4">
                            <div>
                                <label class="form-label">Select Case</label>
                                <select id="hearing-case" class="form-input bg-transparent" required>
                                    ${cases.map(c => `<option value="${c._id}" class="text-black">${c.caseNumber} - ${c.title}</option>`).join('')}
                                </select>
                            </div>
                            <div>
                                <label class="form-label">Title</label>
                                <input type="text" id="hearing-title" class="form-input" required>
                            </div>
                            <div>
                                <label class="form-label">Date & Time</label>
                                <input type="datetime-local" id="hearing-date" class="form-input" required>
                            </div>
                            <div>
                                <label class="form-label">Meeting Link (optional)</label>
                                <input type="url" id="hearing-link" class="form-input">
                            </div>
                            <div>
                                <label class="form-label">Notes</label>
                                <textarea id="hearing-notes" class="form-input" rows="3"></textarea>
                            </div>
                            <div class="pt-4 flex justify-end gap-3 border-t border-[var(--border-color)]">
                                <button type="button" onclick="window.closeModal()" class="btn btn-outline">Cancel</button>
                                <button type="submit" class="btn btn-primary">Schedule</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;
        modalContainer.innerHTML = modalHtml;
        feather.replace();

        document.getElementById('schedule-hearing-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = e.target.querySelector('button[type="submit"]');
            btn.innerHTML = 'Scheduling...'; btn.disabled = true;
            try {
                const dateTimeStr = document.getElementById('hearing-date').value;
                const [datePart, timePart] = dateTimeStr.split('T');

                await api.hearings.schedule({
                    caseId: document.getElementById('hearing-case').value,
                    title: document.getElementById('hearing-title').value,
                    date: dateTimeStr,
                    time: timePart,
                    meetingLink: document.getElementById('hearing-link').value,
                    notes: document.getElementById('hearing-notes').value
                });
                closeModal();
                loadTabContent('hearings');
            } catch (err) {
                alert(err.message);
                btn.innerHTML = 'Schedule'; btn.disabled = false;
            }
        });
    }

    // Evidence: Upload Evidence (Lawyer/Police)
    window.showUploadEvidenceModal = async function() {
        let cases = [];
        let firs = [];
        try {
            const cRes = await api.cases.getAll();
            cases = Array.isArray(cRes) ? cRes : (cRes.data || []);
            const fRes = await api.firs.getAll();
            firs = Array.isArray(fRes) ? fRes : (fRes.data || []);
        } catch(e) {}

        const modalHtml = `
            <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-opacity">
                <div class="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
                    <div class="p-6 border-b border-[var(--border-color)] flex justify-between items-center">
                        <h3 class="text-xl font-bold">Upload Evidence</h3>
                        <button onclick="window.closeModal()" class="text-gray-500 hover:text-gray-700"><i data-feather="x"></i></button>
                    </div>
                    <div class="p-6 overflow-y-auto">
                        <form id="upload-evidence-form" class="space-y-4">
                            <div>
                                <label class="form-label">Link to Case or FIR</label>
                                <select id="evidence-ref" class="form-input bg-transparent" required>
                                    <option value="" disabled selected class="text-gray-500">Select Case/FIR</option>
                                    <optgroup label="Cases" class="text-black">
                                        ${cases.map(c => `<option value="case_${c._id}">${c.caseNumber} - ${c.title}</option>`).join('')}
                                    </optgroup>
                                    <optgroup label="FIRs" class="text-black">
                                        ${firs.map(f => `<option value="fir_${f._id}">${f.firNumber} - ${f.complainantName}</option>`).join('')}
                                    </optgroup>
                                </select>
                            </div>
                            <div>
                                <label class="form-label">Title</label>
                                <input type="text" id="evidence-title" class="form-input" required>
                            </div>
                            <div>
                                <label class="form-label">Description</label>
                                <textarea id="evidence-desc" class="form-input" rows="3"></textarea>
                            </div>
                            <div>
                                <label class="form-label">Protect with Password</label>
                                <input type="password" id="evidence-password" class="form-input" placeholder="Optional">
                            </div>
                            <div>
                                <label class="form-label">File Document/Image</label>
                                <input type="file" id="evidence-file" class="form-input p-2" required>
                            </div>
                            <div class="pt-4 flex justify-end gap-3 border-t border-[var(--border-color)]">
                                <button type="button" onclick="window.closeModal()" class="btn btn-outline">Cancel</button>
                                <button type="submit" class="btn btn-primary">Upload</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;
        modalContainer.innerHTML = modalHtml;
        feather.replace();

        document.getElementById('upload-evidence-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = e.target.querySelector('button[type="submit"]');
            btn.innerHTML = 'Uploading...'; btn.disabled = true;
            try {
                const formData = new FormData();
                const ref = document.getElementById('evidence-ref').value;
                if(ref.startsWith('case_')) formData.append('caseId', ref.replace('case_', ''));
                if(ref.startsWith('fir_')) formData.append('firId', ref.replace('fir_', ''));
                
                formData.append('title', document.getElementById('evidence-title').value);
                formData.append('description', document.getElementById('evidence-desc').value);
                formData.append('password', document.getElementById('evidence-password').value);
                formData.append('file', document.getElementById('evidence-file').files[0]);

                await api.evidence.upload(formData);
                closeModal();
                loadTabContent('evidence');
            } catch (err) {
                alert(err.message);
                btn.innerHTML = 'Upload'; btn.disabled = false;
            }
        });
    }

    // Evidence: Verify/Delete/View
    window.verifyEvidence = async function(id) {
        if(confirm("Verify this evidence?")) {
            try { await api.evidence.verify(id); loadTabContent('evidence'); } catch(e) { alert(e.message); }
        }
    }
    window.deleteEvidence = async function(id) {
        if(confirm("Delete this evidence?")) {
            try { await api.evidence.delete(id); loadTabContent('evidence'); } catch(e) { alert(e.message); }
        }
    }
    window.viewProtectedEvidence = async function(id) {
        const pass = prompt("This evidence is protected. Enter password:");
        if (pass !== null) {
            try {
                const res = await api.evidence.verifyPassword(id, pass);
                window.open(res.fileUrl, '_blank');
            } catch(e) {
                alert(e.message);
            }
        }
    }

    // Judgments: Upload (Judge)
    window.showUploadJudgmentModal = async function() {
        let cases = [];
        try {
            const res = await api.cases.getAll();
            cases = Array.isArray(res) ? res : (res.data || []);
        } catch(e) {}

        const modalHtml = `
            <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-opacity">
                <div class="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
                    <div class="p-6 border-b border-[var(--border-color)] flex justify-between items-center">
                        <h3 class="text-xl font-bold">Upload Judgment</h3>
                        <button onclick="window.closeModal()" class="text-gray-500 hover:text-gray-700"><i data-feather="x"></i></button>
                    </div>
                    <div class="p-6 overflow-y-auto">
                        <form id="upload-judgment-form" class="space-y-4">
                            <div>
                                <label class="form-label">Select Case</label>
                                <select id="judgment-case" class="form-input bg-transparent" required>
                                    ${cases.map(c => `<option value="${c._id}" class="text-black">${c.caseNumber} - ${c.title}</option>`).join('')}
                                </select>
                            </div>
                            <div>
                                <label class="form-label">Title</label>
                                <input type="text" id="judgment-title" class="form-input" required>
                            </div>
                            <div>
                                <label class="form-label">Judgment File (PDF)</label>
                                <input type="file" id="judgment-file" class="form-input p-2" accept=".pdf" required>
                            </div>
                            <div class="pt-4 flex justify-end gap-3 border-t border-[var(--border-color)]">
                                <button type="button" onclick="window.closeModal()" class="btn btn-outline">Cancel</button>
                                <button type="submit" class="btn btn-primary">Upload</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;
        modalContainer.innerHTML = modalHtml;
        feather.replace();

        document.getElementById('upload-judgment-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = e.target.querySelector('button[type="submit"]');
            btn.innerHTML = 'Uploading...'; btn.disabled = true;
            try {
                const formData = new FormData();
                formData.append('caseId', document.getElementById('judgment-case').value);
                formData.append('title', document.getElementById('judgment-title').value);
                formData.append('file', document.getElementById('judgment-file').files[0]);

                await api.judgments.upload(formData);
                closeModal();
                loadTabContent('judgments');
            } catch (err) {
                alert(err.message);
                btn.innerHTML = 'Upload'; btn.disabled = false;
            }
        });
    }

    // Notifications: Mark Read
    window.markNotificationRead = async function(id) {
        try { await api.notifications.markRead(id); loadTabContent('notifications'); } catch(e) { alert(e.message); }
    }

    // --- Chatbot Logic ---
    const chatbotBtn = document.getElementById('chatbot-btn');
    const chatWindow = document.getElementById('chat-window');
    const closeChatBtn = document.getElementById('close-chat');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');

    // Toggle Chat Window
    if (chatbotBtn && chatWindow) {
        chatbotBtn.addEventListener('click', () => {
            chatWindow.classList.remove('hidden');
            chatWindow.classList.add('flex');
            setTimeout(() => chatInput.focus(), 100);
        });

        closeChatBtn.addEventListener('click', () => {
            chatWindow.classList.add('hidden');
            chatWindow.classList.remove('flex');
        });
    }

    const appendMessage = (text, isUser = false) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `flex items-start gap-2 max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : ''}`;
        
        const iconDiv = isUser 
            ? `<div class="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0"><i data-feather="user" class="w-4 h-4 text-blue-500"></i></div>`
            : `<div class="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center flex-shrink-0"><i data-feather="cpu" class="w-4 h-4 text-indigo-500"></i></div>`;
            
        const bubbleDiv = `<div class="bg-[var(--bg-secondary)] border border-[var(--border-color)] p-3 rounded-2xl ${isUser ? 'rounded-tr-none bg-indigo-500 text-white border-transparent' : 'rounded-tl-none'} text-sm shadow-sm">
            ${text}
        </div>`;

        msgDiv.innerHTML = iconDiv + bubbleDiv;
        chatMessages.appendChild(msgDiv);
        feather.replace();
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    if (chatForm) {
        chatForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const text = chatInput.value.trim();
            if (!text) return;

            // Render user message
            appendMessage(text, true);
            chatInput.value = '';
            
            // Show typing indicator
            const typingId = 'typing-' + Date.now();
            const typingDiv = document.createElement('div');
            typingDiv.id = typingId;
            typingDiv.className = `flex items-start gap-2 max-w-[85%]`;
            typingDiv.innerHTML = `<div class="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center flex-shrink-0"><i data-feather="cpu" class="w-4 h-4 text-indigo-500"></i></div>
                <div class="bg-[var(--bg-secondary)] border border-[var(--border-color)] p-3 rounded-2xl rounded-tl-none text-sm shadow-sm flex gap-1 items-center h-10">
                    <div class="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
                    <div class="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
                    <div class="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                </div>`;
            chatMessages.appendChild(typingDiv);
            feather.replace();
            chatMessages.scrollTop = chatMessages.scrollHeight;

            try {
                // Call API
                const response = await api.chat.sendMessage(text);
                document.getElementById(typingId).remove();
                appendMessage(response.reply || 'Sorry, I could not understand that.');
            } catch (err) {
                document.getElementById(typingId).remove();
                appendMessage('Error: ' + err.message);
            }
        });
    }

    // Initial Load
    renderOverview();
});
