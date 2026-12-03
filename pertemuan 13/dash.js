        const temaTersimpan = localStorage.getItem('tema');
        const htmlElement = document.documentElement;
        const btnToggletheme = document.getElementById("themeIcon");
        btnToggletheme.addEventListener('click', klikTema);

        if (temaTersimpan == 'dark') {
            htmlElement.setAttribute('data-bs-theme', 'dark');
            btnToggletheme.classList.remove('fa-sun');
            btnToggletheme.classList.add('fa-moon');
            localStorage.setItem('tema', 'dark');
        } else {
            htmlElement.setAttribute('data-bs-theme', 'light');
            btnToggletheme.classList.remove('fa-moon');
            btnToggletheme.classList.add('fa-sun');
            localStorage.setItem('tema', 'light');
        }

        function klikTema() {
            const temaAktif = htmlElement.getAttribute('data-bs-theme');
            if (temaAktif == 'dark') {
                htmlElement.setAttribute('data-bs-theme', 'light');
                btnToggletheme.classList.remove('fa-moon');
                btnToggletheme.classList.add('fa-sun');
                localStorage.setItem('tema', 'light');
            } else {
                htmlElement.setAttribute('data-bs-theme', 'dark');
                btnToggletheme.classList.remove('fa-sun');
                btnToggletheme.classList.add('fa-moon');
                localStorage.setItem('tema', 'dark');
            }
        }

        const btnSidebarToggle = document.getElementById('sidebarToggle');
        const sidebar = document.getElementById('sidebar');

        if (btnSidebarToggle && sidebar) {
            btnSidebarToggle.addEventListener('click', () => {
                sidebar.classList.toggle('collapsed');
            });
        }