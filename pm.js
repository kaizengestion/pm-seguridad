// PM Seguridad v2: menú del celular y formulario (sin servidor: WhatsApp y mail)
const WA = '5493415614199';

const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const abierto = burger.getAttribute('aria-expanded') === 'true';
  burger.setAttribute('aria-expanded', String(!abierto));
  menu.classList.toggle('is-open', !abierto);
});
menu.addEventListener('click', (e) => {
  if (e.target.closest('a')) { burger.setAttribute('aria-expanded', 'false'); menu.classList.remove('is-open'); }
});

// el menú del celular también se cierra con Escape, tocando afuera o al bajar
const cerrarMenu = () => { burger.setAttribute('aria-expanded', 'false'); menu.classList.remove('is-open'); };
let alturaAbierto = 0;
burger.addEventListener('click', () => { alturaAbierto = scrollY; });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { cerrarMenu(); burger.focus(); } });
document.addEventListener('click', (e) => { if (!menu.contains(e.target) && !burger.contains(e.target)) cerrarMenu(); });
addEventListener('scroll', () => { if (menu.classList.contains('is-open') && Math.abs(scrollY - alturaAbierto) > 60) cerrarMenu(); }, { passive: true });

// el formulario arma un mail a ventas
const form = document.getElementById('form-cotizar');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  const ok = d.nombre.trim() && /\S+@\S+\.\S+/.test(d.mail) && d.pedido.trim();
  form.querySelector('.form__error').hidden = !!ok;
  if (!ok) return;
  const cuerpo = `Nombre: ${d.nombre}\nEmpresa: ${d.empresa}\nMail: ${d.mail}\nTeléfono: ${d.tel}\n\nPedido:\n${d.pedido}`;
  location.href = `mailto:ventas@pmseguridad.com.ar?subject=${encodeURIComponent('Pedido de cotización - ' + (d.empresa || d.nombre))}&body=${encodeURIComponent(cuerpo)}`;
});
