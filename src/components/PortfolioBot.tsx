import Script from "next/script";

// In-browser Transformer chatbot (see ../portfolio-bot). The script loads after the
// page is idle and the model only when the chat is opened.
export default function PortfolioBot() {
  return (
    <>
      <Script src="/portfolio-bot/portfolio-bot.js" type="module" strategy="lazyOnload" />
      <portfolio-bot model="/portfolio-bot/model.json" knowledge="/knowledge.json" />
    </>
  );
}
