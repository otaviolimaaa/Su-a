import Btn from "../Btn/Btn";
import "./Hero.css"
export default function Hero() {
    return (
        <section className="section-hero">
            <h1>Descubra um mundo novo na Suíça</h1>
            <p>Hospedagens exclusivas pacotes a partir de R$ 10.500,00</p>
            <Btn name="Me aventurar" />

        </section>
    );
}