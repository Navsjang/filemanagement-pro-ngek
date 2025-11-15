// Dynamic single-page behavior with error handling and smooth transitions
try {
    const menuBtn = document.getElementById('hamburger');
    const mainMenu = document.getElementById('mainMenu');
    if (menuBtn && mainMenu) {
        menuBtn.addEventListener('click', () => {
            mainMenu.classList.toggle('hidden');
            mainMenu.setAttribute('aria-hidden', mainMenu.classList.contains('hidden') ? 'true' : 'false');
        });
    }

    document.querySelectorAll('#mainMenu a').forEach(a => {
        a.addEventListener('click', (e) => {
            e.preventDefault();
            const page = a.dataset.page;
            showPage(page);
            if (mainMenu) mainMenu.classList.add('hidden');
        });
    });

    function showPage(page) {
        document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
        const el = document.getElementById(page);
        if (el) {
            el.classList.remove('hidden');
            el.scrollIntoView({ behavior: 'smooth' });
        }
        if (page === 'tools') initTools();
        if (page === 'quiz') loadQuiz();
    }

    // Topics content
    const topics = {
        "paths": {
            "title": "Construct/Interpret Absolute vs. Relative Paths",
            "content": `
<h3>🌍 What Is a Path?</h3>
<p>A path is the address of a file or folder in your computer.</p>
<p><strong>Absolute Path:</strong> Full address from the root (e.g., C:\\Users\\John\\Documents\\file.txt on Windows or /home/user/docs/file.txt on Linux/Mac).</p>
<p><strong>Relative Path:</strong> Address from your current location (e.g., docs/file.txt).</p>
<h3>Examples</h3>
<ul>
<li>Absolute: /home/user/projects/report.pdf</li>
<li>Relative: projects/report.pdf (if you're in /home/user)</li>
</ul>
<p>Use absolute for full access, relative for flexibility.</p>
<img src="assets/images/abs_rel_diagram.png" alt="Diagram" style="max-width:100%;border-radius:8px;" onerror="this.style.display='none';">
`
        },
        "search": {
            "title": "Use Search Operators and Saved Searches",
            "content": `
<h3>🔍 Search Operators</h3>
<p>In File Explorer or Finder, use operators to filter:</p>
<ul>
<li>*.ext (e.g., *.pdf for PDFs)</li>
<li>datemodified:today (files modified today)</li>
<li>size:>50MB (files larger than 50MB)</li>
<li>content:keyword (files containing "keyword")</li>
</ul>
<h3>Saved Searches</h3>
<p>Save searches as Smart Folders (Mac) or saved searches (Windows) for reuse, like "Recent Photos".</p>
<p>Example: Search "name:report AND kind:document" to find report documents.</p>
`
        },
        "organize": {
            "title": "Organize with System Folders Appropriately",
            "content": `
<h3>📂 System Folders</h3>
<p>Use built-in folders for organization:</p>
<ul>
<li><strong>Documents:</strong> Work files, reports</li>
<li><strong>Pictures:</strong> Images and photos</li>
<li><strong>Music:</strong> Audio files</li>
<li><strong>Downloads:</strong> Temporary files (clean regularly)</li>
<li><strong>Desktop:</strong> Quick access, but avoid clutter</li>
</ul>
<p>Tip: Create subfolders like Documents/Projects/2023/ and use naming like YYYY-MM-DD_ProjectName.</p>
`
        }
    };

    document.querySelectorAll('.topic-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.topic;
            const area = document.getElementById('topicContent');
            if (area && topics[id]) {
                area.innerHTML = `<h2>${topics[id].title}</h2>` + topics[id].content;
                area.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Tools init
    function initTools() {
        const explorerArea = document.getElementById('explorerArea');
        if (!explorerArea) return;
        explorerArea.innerHTML = '';
        let path = ['C:', 'Users', 'John', 'Documents', 'Projects'];
        function render() {
            const pathBar = document.getElementById('pathBar');
            if (pathBar) pathBar.textContent = path.join('\\');
            const mapping = {
                'C:/Users/John/Documents/Projects': ['FileManagement', 'report.txt'],
                'C:/Users/John/Documents/Projects/FileManagement': ['report.txt']
            };
            const level = path.join('/');
            const childs = mapping[level] || [];
            let html = '<ul>';
            childs.forEach(c => html += `<li class="expl-item">${c}</li>`);
            html += '</ul>';
            explorerArea.innerHTML = html;
            document.querySelectorAll('.expl-item').forEach(it => {
                it.onclick = () => {
                    const name = it.textContent;
                    if (name.endsWith('.txt')) alert('Opening ' + name);
                    else { path.push(name); render(); }
                };
            });
        }
        render();

        // Search simulator
        const searchBox = document.getElementById('toolSearch');
        const searchBtn = document.getElementById('toolSearchBtn');
        if (searchBtn && searchBox) {
            searchBtn.onclick = () => {
                const q = searchBox.value.trim();
                const files = ['report.txt', 'image.png', 'notes.docx', 'report(1).txt', 'homework.pdf'];
                if (!q) { alert('Enter a search term!'); return; }
                try {
                    const pattern = '^' + q.replace(/\./g, '\\.').replace(/\*/g, '.*') + '$';
                    const re = new RegExp(pattern, 'i');
                    const res = files.filter(f => re.test(f));
                    alert(res.length ? 'Found: ' + res.join(', ') : 'No matches');
                } catch (e) {
                    alert('Invalid search pattern');
                }
            };
        }
    }

    // Drag-and-drop handlers
    function allowDrop(ev) { ev.preventDefault(); }
    function dragHandler(ev) { ev.dataTransfer.setData('text', ev.target.textContent); }
    function dropHandler(ev, folder) {
        ev.preventDefault();
        const name = ev.dataTransfer.getData('text');
        alert(name + ' moved to ' + folder);
        document.querySelectorAll('.file').forEach(el => { if (el.textContent === name) el.remove(); });
    }

    // Quiz
    const quizQuestions = [
        { q: 'Which is an absolute path?', opts: ['Documents/report.txt', 'C:\\Users\\John\\report.txt', '../report.txt'], a: 1 },
        { q: 'Which operator finds files starting with "report"?', opts: ['*report*', 'report*', '*.report'], a: 1 },
        { q: 'Where should music files be stored?', opts: ['Documents', 'Images', 'Music'], a: 2 },
        { q: 'What does ".." mean in a path?', opts: ['Current folder', 'Parent folder', 'Root folder'], a: 1 },
        { q: 'Which is a relative path?', opts: ['/home/user/Projects/report.txt', 'Projects/report.txt', 'C:\\report.txt'], a: 1 }
    ];

    function loadQuiz() {
        const area = document.getElementById('quizArea');
        if (!area) return;
        area.innerHTML = '';
        quizQuestions.forEach((qq, idx) => {
            const div = document.createElement('div'); div.className = 'quiz-card';
            div.innerHTML = `<p><strong>Q${idx + 1}:</strong> ${qq.q}</p>`;
            qq.opts.forEach((opt, i) => {
                const btn = document.createElement('button'); btn.innerText = opt;
                btn.onclick = () => {
                    if (i === qq.a) { btn.style.background = 'green'; alert('Correct!'); } else { btn.style.background = 'red'; alert('Incorrect'); }
                };
                div.appendChild(btn);
            });
            area.appendChild(div);
        });
        const resultArea = document.getElementById('quizResult');
        if (resultArea) resultArea.textContent = 'Click answers for instant feedback.';
    }

    // Show home initially
    showPage('home');
} catch (error) {
    console.error('Error loading app.js:', error);
}