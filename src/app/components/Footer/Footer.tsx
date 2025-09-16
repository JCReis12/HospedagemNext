import './Footer.css';
import Btn from '../Btn/Btn';

export default function Footer() {
  return (
    <footer className="cta-footer-container">
      <div className="cta-footer-content">
        <h2 className="cta-footer-title">
          A Roma Essencial cuida da sua estadia perto do coração da fé católica!
        </h2>
        <p className="cta-footer-subtitle">
          Hospedagens selecionadas ao lado do Vaticano.
          Clique aqui para falar com nossos corretores!
        </p>
        
        <a href="https://www.whatsapp.com/?lang=pt_BR"><Btn name="Whatsapp" /></a>
      </div>
    </footer>
  );
}