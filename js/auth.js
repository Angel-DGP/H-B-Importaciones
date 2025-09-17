(function(){
  const form = document.getElementById('login-form');
  if(!form) return;

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value;

    const users = StorageAPI.getUsers();
    const user = users.find(u => u.email.toLowerCase()===email && u.password===password && u.active!==false);
    if(!user){
      alert('Credenciales inválidas o usuario inactivo');
      return;
    }
    StorageAPI.setSession({ id:user.id, role:user.role, name:user.name });
    // Redirigir según el rol
    switch(user.role) {
      case 'admin':
        window.location.href = '../admin/index.html';
        break;
      case 'distributor':
        window.location.href = '../distri/index.html';
        break;
      case 'client':
        window.location.href = '../user/index.html';
        break;
      default:
        window.location.href = '../../index.html';
    }
  });

  // Autocompletar usuarios demo
  const map = {
    admin: { email:'admin@hb.local', password:'admin123' },
    distributor: { email:'alfa@hb.local', password:'alfa123' },
    client: { email:'cliente@hb.local', password:'cliente123' }
  };
  document.querySelectorAll('[data-fill-user]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const key = btn.getAttribute('data-fill-user');
      const creds = map[key];
      if(!creds) return;
      document.getElementById('email').value = creds.email;
      document.getElementById('password').value = creds.password;
    });
  });
})();


