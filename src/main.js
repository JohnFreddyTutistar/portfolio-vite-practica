import './style.css'
import imgFoto from './assets/imgFoto.png'
import html_logo from './assets/html_logo.png'
import css_logo from './assets/css-logo.png'
import js_logo from './assets/js-logo.png'
import vite_logo from './assets/vite-logo.png'

document.querySelector('#app').innerHTML = `
<section id="center">
  <div>
    <nav>
      <ul class="menu-items">
        <li><a href="about">Sobre mi</a></li>
        <li><a href="#">Contacto</a></li>
        <li><a href="#">Proyectos</a></li>
        <li><a href="#">Habilidades</a></li>
      </ul>
    </nav>
  </div>
  <div class="hero">
    <img src="${imgFoto}" class="img-fade" width="450">
  </div>
  <div>
    <h1>Maria Fernanda Rosero</h1>
    <hr style="width: 45%">
    <p>Técnico en sistemas computacionales</p>
    <p>Desarrolladora web</p>
  </div>
</section>

<div id="spacer"></div>

<section id="center">
  <h2>Sobre mi</h2>
  <p style="padding:30px">I was born in the city of Pasto, Colombia on February 3, 1994, I am currently 28 years old, since I was very young I have been very curious about technology and its operation, that is why I studied Systems Engineering, I like front-end development, but Lately I'm very interested in server-side (back-end) programming. Number one fan of learning and the interaction of new technologies. "Never Stop Learning". </p>
</section>



<section id="next-steps">
  <div>
    <h2>Habilidades</h2>
    <div style="text-align: center; margin-top: 60px">
      <img src="${html_logo}" width="150">
      <img src="${css_logo}" width="150">
      </div>
      
    <div style="text-align: center">
      <img src="${js_logo}" width="150">
      <img src="${vite_logo}" width="150">
    </div>
  </div>

  <div>
    <form>
      <h2 style="text-align: center; margin-bottom: 60px">Contáctame</h2>
      <div class="form-container">

        <div class="form-group">
          <label>Nombre</label>
          <input type="email" placeholder="Digita tu nombre">
        </div>

        <div class="form-group">
          <label>Email</label>
          <input type="email" placeholder="example@email.com">
        </div>

        <div class="form-group">
          <label>Mensaje</label>
          <input type="text" placeholder="Ausnto">
        </div>

        <button class="btn">Enviar</button>

      </div>
    </form>
  </div>
</section>

<section>
  <footer class="footer">
  <div class="footer-container">
    <h3>Gracias por visitar mi portafolio</h3>
    <p class="footer-copy">
      © 2026 Mi Sitio Web - Todos los derechos reservados
    </p>
  </div>
</footer>
</section>
`

