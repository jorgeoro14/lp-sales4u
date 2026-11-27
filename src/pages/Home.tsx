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
import TestimonialCard from "../components/TestimonialCard";
import AvatarOne from "../assets/avatar1.svg";
import AvatarTwo from "../assets/avatar2.svg";
import AvatarThree from "../assets/avatar3.svg";
import "../styles/testimonials.css";
import Check from "../assets/check.svg";
import "../styles/pricing.css";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const testimonials = [
    {
        image: AvatarOne,
        text: "Passei a focar na entrega enquanto o comercial cuidava das reuniões.",
        name: "Pessoa A",
        role: "Exemplo ilustrativo",
        stars: 5,
    },
    {
        image: AvatarTwo,
        text: "Agora recebo os leads qualificados e sei em que etapa está cada conversa.",
        name: "Pessoa B",
        role: "Exemplo ilustrativo",
        stars: 4,
    },
    {
        image: AvatarThree,
        text: "Sem mensalidade fixa, ficou mais simples começar a terceirizar as vendas.",
        name: "Pessoa C",
        role: "Exemplo ilustrativo",
        stars: 5,
    },
];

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
            <section id="testimonials">
                <header>
                    <span>
                        <p className="desktop-only">Experiência do cliente</p>
                        <h2>Cada cliente importa!</h2>
                    </span>
                    <p>
                        Estamos começando, então os relatos abaixo são exemplos
                        ilustrativos do atendimento que queremos entregar.
                    </p>
                </header>

                <section className="carousel">
                    <div className="carousel-content">
                        {testimonials.map((item) => (
                            <TestimonialCard key={item.name} {...item} />
                        ))}
                    </div>
                    <div className="carousel-content">
                        {testimonials.map((item) => (
                            <TestimonialCard key={item.name} {...item} />
                        ))}
                    </div>
                </section>
            </section>
            <section id="pricing" className="container">
                <header>
                    <p className="desktop-only">Planos e preços</p>
                    <h2>Nossos planos</h2>
                </header>

                <section className="even-columns gap-1.5">
                    <div className="pricing-card">
                        <span className="plan">
                            <h3>Diagnóstico</h3>
                            <p>Uma conversa para entender o comercial da sua agência.</p>
                        </span>
                        <h2>Grátis</h2>
                        <Button text="Agendar" secondary />
                        <span className="hr" />
                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Entendimento da sua oferta</p>
                        </span>
                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Definição do cliente ideal</p>
                        </span>
                    </div>

                    <div className="pricing-card premium">
                        <span className="bonus">
                            <p>SEM MENSALIDADE FIXA</p>
                        </span>
                        <span className="plan">
                            <h3>SDR + Closer</h3>
                            <p>Comercial terceirizado, da prospecção ao fechamento.</p>
                        </span>
                        <span className="price">
                            <h2>Variável</h2>
                            <p>por contrato</p>
                        </span>
                        <Button text="Fale conosco" />
                        <span className="hr" />
                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Prospecção e qualificação</p>
                        </span>
                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Reuniões e negociação</p>
                        </span>
                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Remuneração sobre contratos fechados</p>
                        </span>
                    </div>

                    <div className="pricing-card">
                        <span className="plan">
                            <h3>Sob medida</h3>
                            <p>Para agências com uma necessidade específica.</p>
                        </span>
                        <h2>Sob consulta</h2>
                        <Button text="Consultar" secondary />
                        <span className="hr" />
                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Escopo definido em conjunto</p>
                        </span>
                        <span className="features">
                            <img src={Check} alt="ícone check" width={24} height={24} />
                            <p>Proposta personalizada</p>
                        </span>
                    </div>
                </section>
            </section>
            <Contact />
            <Footer />
        </>
    )
}