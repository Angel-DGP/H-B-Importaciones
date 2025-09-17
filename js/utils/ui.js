(function(){
  function formatPrice(cents){
    return new Intl.NumberFormat('es-CO',{ style:'currency', currency:'COP', maximumFractionDigits:0 }).format(cents);
  }

  function createLogoutButton(){
    const btn = document.createElement('button');
    btn.className = 'btn icon logout';
    btn.title = 'Cerrar sesión';
    btn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M10 6H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M14 16l4-4-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M18 12H10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    btn.addEventListener('click', ()=>{
      StorageAPI.clearSession();
      // Redirigir a la página principal según la ubicación actual
      const currentPath = window.location.pathname;
      if (currentPath.includes('/admin/') || currentPath.includes('/distri/') || currentPath.includes('/user/')) {
        window.location.href = '../../index.html';
      } else if (currentPath.includes('/auth/')) {
        window.location.href = '../../index.html';
      } else {
        window.location.href = 'index.html';
      }
    });
    return btn;
  }

  function mountAuthNav(){
    const session = StorageAPI.getSession();
    const loginLink = document.getElementById('login-link');
    const logoutContainer = document.getElementById('logout-container');
    if(!loginLink || !logoutContainer) return;
    if(session){
      loginLink.style.display = 'none';
      logoutContainer.innerHTML = '';
      logoutContainer.appendChild(createLogoutButton());
    } else {
      loginLink.style.display = '';
      logoutContainer.innerHTML = '';
    }
  }

  window.UI = { formatPrice, createLogoutButton, mountAuthNav };

  document.addEventListener('DOMContentLoaded', mountAuthNav);
})();


