import { useState } from "react";
import type { SubmitEvent } from "react";
import Button from "./Button";
import "../styles/contact.css";

interface IContactData {
    email: string;
    message: string;
}

async function sendContactEmail(data: IContactData) {
    const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error ?? "Erro ao enviar mensagem.");
    }
}

export default function Contact() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [sending, setSending] = useState(false);
    const [feedback, setFeedback] = useState("");

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        if (sending) return;

        setSending(true);
        setFeedback("");

        try {
            await sendContactEmail({ email, message });
            setFeedback("Mensagem enviada com sucesso!");
            setEmail("");
            setMessage("");
        } catch (error) {
            setFeedback(error instanceof Error ? error.message : "Erro ao enviar mensagem.");
        } finally {
            setSending(false);
        }
    }

    return (
        <section id="contact" className="container">
            <header>
                <p className="desktop-only">Envie sua dúvida</p>
                <h2>Entre em contato</h2>
                <p>
                    Estamos dispostos a tirar qualquer dúvida
                    <span className="desktop-only">
                        {" "}sobre prospecção, fechamento ou como funciona o nosso trabalho
                    </span>. 😎
                </p>
            </header>

            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    name="email"
                    placeholder="Seu melhor e-mail"
                    aria-label="Seu e-mail"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />
                <textarea
                    name="message"
                    rows={2}
                    placeholder="Motivo do contato. Ex: como funciona?"
                    aria-label="Motivo do contato"
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    required
                />
                <Button text={sending ? "Enviando..." : "Enviar"} />
                {feedback && <p role="status">{feedback}</p>}
            </form>
        </section>
    )
}