// Menjalankan seluruh interaksi setelah struktur halaman selesai dimuat.
document.addEventListener('DOMContentLoaded', () => {
  // Mengaktifkan animasi masuk bila library AOS tersedia.
  if (window.AOS) AOS.init({ duration: 700, once: true, offset: 70 });

  // Menyisipkan tahun saat ini pada sidebar dan footer.
  const year = new Date().getFullYear();
  document.querySelectorAll('#year, #yearFooter').forEach((el) => { el.textContent = year; });

  // Efek teks bergantian untuk menunjukkan bidang yang dikerjakan.
  const roles = ['Web Developer', 'Fotografer Papua', 'Edukator Coding', 'Content Creator'];
  const typingElement = document.getElementById('typing-text');
  let roleIndex = 0, charIndex = 0, deleting = false;
  const typeRole = () => {
    if (!typingElement) return;
    const word = roles[roleIndex];
    charIndex += deleting ? -1 : 1;
    typingElement.textContent = word.slice(0, charIndex);
    let delay = deleting ? 45 : 85;
    if (!deleting && charIndex === word.length) { deleting = true; delay = 1800; }
    else if (deleting && charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 380; }
    window.setTimeout(typeRole, delay);
  };
  typeRole();

  // Membuka dan menutup sidebar khusus pada ukuran layar ponsel.
  const sidebar = document.getElementById('sidebar');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const menuBackdrop = document.querySelector('.menu-backdrop');
  const setMobileMenu = (isOpen) => {
    sidebar?.classList.toggle('active', isOpen);
    menuBackdrop?.classList.toggle('active', isOpen);
    mobileToggle?.setAttribute('aria-expanded', String(isOpen));
    mobileToggle?.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    mobileToggle?.querySelector('i')?.classList.toggle('fa-bars', !isOpen);
    mobileToggle?.querySelector('i')?.classList.toggle('fa-xmark', isOpen);
  };
  window.toggleSidebar = () => setMobileMenu(!sidebar?.classList.contains('active'));
  window.closeMobileMenu = () => { if (window.innerWidth <= 820) setMobileMenu(false); };
  window.addEventListener('keydown', (event) => { if (event.key === 'Escape') window.closeMobileMenu(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 820) setMobileMenu(false); });

  // Menandai menu aktif serta memperbarui indikator kemajuan saat halaman digulir.
  const navLinks = [...document.querySelectorAll('.nav-link')];
  const sections = [...document.querySelectorAll('main section[id]')];
  const updateScroll = () => {
    const root = document.documentElement;
    const maxScroll = root.scrollHeight - root.clientHeight;
    document.getElementById('progressBar').style.width = `${maxScroll ? root.scrollTop / maxScroll * 100 : 0}%`;
    let current = sections[0]?.id;
    sections.forEach((section) => { if (window.scrollY >= section.offsetTop - 180) current = section.id; });
    navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
  };
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  // Filter galeri: kategori dipetakan ke kartu di dalam galeri saja.
  const portfolio = document.getElementById('portfolio');
  const filterButtons = [...(portfolio?.querySelectorAll('.filter-btn') ?? [])];
  const projectCards = [...(portfolio?.querySelectorAll('.project-card') ?? [])];
  const applyProjectFilter = (category = 'all', activeButton = filterButtons[0]) => {
    filterButtons.forEach((button) => {
      const isActive = button === activeButton;
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    projectCards.forEach((card) => {
      const isVisible = category === 'all' || card.dataset.category === category;
      card.hidden = !isVisible;
      card.classList.toggle('hide', !isVisible);
    });

    if (window.AOS && typeof AOS.refreshHard === 'function') AOS.refreshHard();
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => applyProjectFilter(button.dataset.filter, button));
  });
  if (filterButtons.length) applyProjectFilter(filterButtons[0].dataset.filter, filterButtons[0]);

  // Mengganti panel riwayat tanpa berpindah halaman.
  window.openTab = (event, tabName) => {
    document.querySelectorAll('.tab-pane').forEach((tab) => tab.classList.toggle('active', tab.id === tabName));
    document.querySelectorAll('.tab-btn').forEach((tab) => tab.classList.toggle('active', tab === event.currentTarget));
  };
});
