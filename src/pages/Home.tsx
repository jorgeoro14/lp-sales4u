import Header from "./Header";
import Button from "../components/Button";
import HeroRectangleOne from "../assets/images/rectangleOne.png";
import HeroRectangleTwo from "../assets/images/rectangleTwo.png";
import "../styles/utility.css";
import "../styles/hero.css";

export default function Home() {
    return (
        <>
            <Header />

            <section id="hero">
                <span className="desktop-only">
                    <img src={HeroRectangleTwo} alt="Retângulo decorativo" />
                </span>
                <img src={HeroRectangleOne} alt="Retângulo decorativo" />

                <div className="container content">
                    <p className="desktop-only">Olá</p>
                    <h1>Sua agência entrega. A gente vende.</h1>
                    <p>
                        Terceirização comercial para donos de agência e gestores de tráfego
                        que querem conquistar clientes sem precisar vender sozinhos.
                    </p>
                    <div className="flex gap-1">
                        <span><Button text="Fale conosco" /></span>
                        <span className="desktop-only">
                            <Button text="Veja mais" secondary />
                        </span>
                    </div>
                </div>
            </section>
        </>
    )
}