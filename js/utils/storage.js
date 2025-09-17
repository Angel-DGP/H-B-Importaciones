(function(){
  const STORAGE_KEYS = {
    users: 'hb_users',
    session: 'hb_session',
    products: 'hb_products',
    cart: 'hb_cart'
  };

  function readJson(key, fallback){
    try{
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    }catch(err){
      console.warn('storage read error', key, err);
      return fallback;
    }
  }

  function writeJson(key, value){
    try{
      localStorage.setItem(key, JSON.stringify(value));
    }catch(err){
      console.warn('storage write error', key, err);
    }
  }

  function ensureSeed(){
    if(!readJson(STORAGE_KEYS.users)){
      writeJson(STORAGE_KEYS.users,[
        { id:'u1', role:'admin', name:'Admin', email:'admin@hb.local', password:'admin123', active:true },
        { id:'d1', role:'distributor', name:'Distribuidora Alfa', email:'alfa@hb.local', password:'alfa123', active:true, whatsapp:'+573001112233' },
        { id:'c1', role:'client', name:'Cliente Demo', email:'cliente@hb.local', password:'cliente123', active:true }
      ]);
    }
    if(!readJson(STORAGE_KEYS.products)){
      writeJson(STORAGE_KEYS.products,[
        { id:'p1', owner:'d1', name:'Auriculares BT', price:99000, stock:12, category:'Audio', image:'' },
        { id:'p2', owner:'d1', name:'Power Bank 10k', price:75000, stock:5, category:'Accesorios', image:'' },
        { id:'p3', owner:'d1', name:'Cable USB-C', price:25000, stock:0, category:'Accesorios', image:'' }
      ]);
    }
    if(!readJson(STORAGE_KEYS.cart)){
      writeJson(STORAGE_KEYS.cart, []);
    }
  }

  function getSession(){
    return readJson(STORAGE_KEYS.session, null);
  }
  function setSession(session){
    writeJson(STORAGE_KEYS.session, session);
  }
  function clearSession(){
    localStorage.removeItem(STORAGE_KEYS.session);
  }

  function getUsers(){ return readJson(STORAGE_KEYS.users, []); }
  function setUsers(list){ writeJson(STORAGE_KEYS.users, list); }
  function getProducts(){ return readJson(STORAGE_KEYS.products, []); }
  function setProducts(list){ writeJson(STORAGE_KEYS.products, list); }
  function getCart(){ return readJson(STORAGE_KEYS.cart, []); }
  function setCart(list){ writeJson(STORAGE_KEYS.cart, list); }

  ensureSeed();

  window.StorageAPI = {
    STORAGE_KEYS,
    readJson, writeJson,
    getSession, setSession, clearSession,
    getUsers, setUsers,
    getProducts, setProducts,
    getCart, setCart
  };
})();


