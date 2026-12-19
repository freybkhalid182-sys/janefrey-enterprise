import React from 'react';

function App() {
  return (
    <div>
      <header>
        <h1>JANEFREY ENTERPRISE</h1>
        <p>Karibu kwenye duka letu la vyakula na vinywaji</p>
      </header>

      <nav>
        <a href="#home">Home</a>
        <a href="#products">Bidhaa</a>
        <a href="#contact">Mawasiliano</a>
      </nav>

      <section id="home">
        <h2>Karibu Janefrey Enterprise</h2>
        <p>Bidhaa bora, huduma nzuri na bei nafuu.</p>
        <button>Angalia Bidhaa</button>
      </section>

      <section id="products">
        <h2>Bidhaa Zetu</h2>

        <div>
          <h3>Vyakula</h3>
          <p>Karibu kupata vyakula mbalimbali.</p>
        </div>

        <div>
          <h3>Vinywaji</h3>
          <p>Tunapatikana kwa ajili ya mahitaji yako.</p>
        </div>
      </section>

      <footer id="contact">
        <h3>Janefrey Enterprise</h3>
        <p>Asante kwa kututembelea!</p>
      </footer>
    </div>
  );
}

export default App;
