import Logo from "../assets/icons/logo.svg";
import Instagram from "../assets/instagram.svg";
import Facebook from "../assets/facebook.svg";
import Youtube from "../assets/youtube.svg";
import "../styles/footer.css";

const socialLinks = [
    { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/" },
    { name: "Facebook", icon: Facebook, href: "https://www.facebook.com/" },
    { name: "YouTube", icon: Youtube, href: "https://www.youtube.com/" },
];

const columns = [
    {
        title: "Empresa",
        links: [
            { label: "Início", href: "#" },
            { label: "Sobre nós", href: "#hero" },
            { label: "Fale conosco", href: "#contact" },
        ],
    },
    {
        title: "Serviços",
        links: [
            { label: "Prospecção", href: "#solution" },
            { label: "Fechamento", href: "#solution" },
            { label: "Comercial terceirizado", href: "#pricing" },
        ],
    },
    {
        title: "Navegue",
        links: [
            { label: "Soluções", href: "#solution" },
            { label: "Depoimentos", href: "#testimonials" },
            { label: "Planos", href: "#pricing" },
            { label: "Contato", href: "#contact" },
        ],
    },
];

export default function Footer() {
    return (
        <footer id="footer">
            <div className="container footer-content">
                <div className="footer-brand">
                    <img src={Logo} alt="Logo Sales4U" width={165} height={60} />
                    <ul className="flex gap-1">
                        {socialLinks.map((social) => (
                            <li key={social.name}>
                                <a href={social.href} target="_blank" rel="noreferrer">
                                    <img src={social.icon} alt={social.name} width={24} height={24} />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {columns.map((column) => (
                    <div className="footer-column" key={column.title}>
                        <h3>{column.title}</h3>
                        <ul>
                            {column.links.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href}>{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="footer-bottom">
                <p>Feito com amor na aula de Programação Web. Todos os direitos reservados.</p>
            </div>
        </footer>
    )
}