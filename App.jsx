import React from "react";

export default function App() {
  const BRAND = {
    name: "Farmácia Menor Preço",
    logo: "/logo.svg",
    primaryColor: "#c53030", // red
    accentColor: "#ffd54f", // yellow
  };

  const waNumber = "557592946877"; // no plus, for wa.me links
  const waMessage = "Olá! Gostaria de saber mais sobre os produtos da Farmácia Menor Preço!";

  const products = [
    {
      id: 1,
      name: "Fralda Panda P – 80 un",
      price: "43,00",
      image: "/panda.webp",
      desc: "Alta absorção e maciez — pacote com 80 unidades",
    },
    {
      id: 2,
      name: "Lenço Umedecido Puro Amor – 100 un",
      price: "14,00",
      image: "/lenco.jpg",
      desc: "Toalhas umedecidas - cuidado suave para a pele do bebê",
    },
    {
      id: 3,
      name: "Leite Nestlé NAN (0–6 meses) – 800g",
      price: "78,00",
      image: "/nan.webp",
      desc: "Fórmula infantil para 0 a 6 meses - 800g",
    },
  ];

  function waLink(text) {
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
  }

  return (
    <div className="page">
      <header className="topbar">
        <div className="container">
          <div className="brand">
            <img src={BRAND.logo} alt={BRAND.name} className="logo" />
            <div className="brand-name" style={{color: BRAND.primaryColor}}>{BRAND.name}</div>
          </div>
          <nav className="nav">
            <a href="#inicio">Início</a>
            <a href="#produtos">Produtos</a>
            <a href="#contato">Contato</a>
          </nav>
        </div>
      </header>

      <section id="inicio" className="hero">
        <div className="container hero-inner">
          <div>
            <h1 style={{color: BRAND.primaryColor}}>Ofertas e produtos para o seu dia a dia</h1>
            <p>Encontre fraldas, lenços, fórmulas infantis e produtos essenciais com entrega rápida.</p>
          </div>
          <div className="hero-box" style={{borderColor: BRAND.accentColor}}>
            <h4>Frete grátis acima de R$ 99</h4>
            <p>Cadastre-se e receba cupons pelo WhatsApp.</p>
          </div>
        </div>
      </section>

      <section id="produtos" className="products container">
        <h2 style={{color: BRAND.primaryColor}}>Produtos em destaque</h2>
        <div className="grid">
          {products.map(p => (
            <div className="card" key={p.id}>
              <div className="card-img">
                <img src={p.image} alt={p.name} />
              </div>
              <div className="card-body">
                <h3>{p.name}</h3>
                <p className="desc">{p.desc}</p>
                <div className="card-footer">
                  <div className="price">R$ {p.price}</div>
                  <a className="wa-btn" href={waLink(`Olá! Gostaria de saber mais sobre: ${p.name} - Farmácia Menor Preço`)} target="_blank" rel="noreferrer">Comprar via WhatsApp</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contato" className="contact container">
        <h2 style={{color: BRAND.primaryColor}}>Contato</h2>
        <p>Fale conosco pelo WhatsApp: <a href={waLink(waMessage)} target="_blank" rel="noreferrer">+55 75 9294-6877</a></p>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-left">
            <div className="brand-name" style={{color: BRAND.primaryColor}}>{BRAND.name}</div>
            <div className="muted">Atendimento online • Entrega em todo o Brasil</div>
          </div>
          <div className="footer-right">
            <div className="muted">© {new Date().getFullYear()} Farmácia Menor Preço — Todos os direitos reservados.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}