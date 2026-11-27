import Header from "./Header";
import Button from "../components/Button";
import HeroRectangleOne from "../assets/images/rectangleOne.png";
import HeroRectangleTwo from "../assets/images/rectangleTwo.png";
import "../styles/utility.css";
import "../styles/hero.css";
import Card from "../components/Card";
import Prospeccao from "../assets/prospeccao.svg";
import Fechamento from "../assets/fechamento.svg";
import Variavel from "../assets/variavel.svg";
import "../styles/solution.css";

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
            <section className="container" id="solution">
    <header>
        <span>
            <h2>Soluções</h2>
            <span className="desktop-only">
                <h2>Sob medida para você</h2>
            </span>
        </span>
        <p>
            Sua agência é boa de entrega e a <strong>Sales4U</strong> cuida
            do comercial. Veja como funciona o nosso trabalho.
        </p>
    </header>

    <section className="even-columns">
        <Card
            icon={Prospeccao}
            iconAlt="ícone de alvo"
            title="Prospecção"
            text="Nosso SDR busca, aborda e qualifica possíveis clientes para a sua agência."
        />
        <Card
            icon={Fechamento}
            iconAlt="ícone de confirmação"
            title="Fechamento"
            text="Nosso Closer conduz as reuniões e a negociação com os leads qualificados."
        />
        <Card
            icon={Variavel}
            iconAlt="ícone de gráfico em alta"
            title="Só no variável"
            text="Sem mensalidade fixa: a remuneração é calculada sobre os contratos fechados."
        />
    </section>
</section>
        </>
    )
}