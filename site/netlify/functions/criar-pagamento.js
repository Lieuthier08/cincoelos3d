/* Cria a cobrança no Mercado Pago e devolve o link de pagamento.
   Os preços vêm de produtos.js (nunca do navegador), para o cliente não conseguir alterá-los.
   Necessita da variável de ambiente MP_ACCESS_TOKEN (veja LEIA-ME.txt). */
const { LOJA, PRODUTOS } = require("../../produtos.js");

const resposta = (status, corpo) => ({
  statusCode: status,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(corpo)
});

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return resposta(405, { erro: "Método não permitido" });
  if (!process.env.MP_ACCESS_TOKEN) return resposta(500, { erro: "Pagamento ainda não configurado pela loja." });

  let dados;
  try { dados = JSON.parse(event.body || "{}"); } catch (e) { return resposta(400, { erro: "Pedido inválido." }); }

  const cliente = dados.cliente || {};
  if (!cliente.nome || !cliente.whatsapp) return resposta(400, { erro: "Informe nome e WhatsApp." });
  const entrega = cliente.entrega === "entrega";
  if (entrega && !cliente.endereco) return resposta(400, { erro: "Informe o endereço de entrega." });

  // Monta os itens usando os preços do servidor
  const itens = [];
  for (const it of dados.itens || []) {
    const prod = PRODUTOS.find(p => p.nome === it.nome);
    const qtd = parseInt(it.qtd, 10);
    if (!prod || prod.esgotado || !(qtd >= 1 && qtd <= 99)) {
      return resposta(400, { erro: `Produto indisponível: ${it.nome}` });
    }
    itens.push({ title: prod.nome, quantity: qtd, unit_price: prod.preco, currency_id: "BRL" });
  }
  if (!itens.length) return resposta(400, { erro: "Carrinho vazio." });

  const site = (process.env.SITE_URL || event.headers.origin || "").replace(/\/$/, "");
  const preferencia = {
    items: itens,
    payer: {
      name: cliente.nome,
      ...(cliente.email ? { email: cliente.email } : {})
    },
    back_urls: {
      success: `${site}/sucesso.html`,
      pending: `${site}/sucesso.html`,
      failure: `${site}/#catalogo`
    },
    auto_return: "approved",
    statement_descriptor: LOJA.nome.slice(0, 22),
    // Estes dados aparecem no painel do Mercado Pago junto com a venda
    metadata: {
      cliente: cliente.nome,
      whatsapp: cliente.whatsapp,
      entrega: entrega ? "Entrega" : "Retirada",
      endereco: cliente.endereco || "",
      observacoes: cliente.obs || ""
    }
  };
  if (entrega && LOJA.frete > 0) preferencia.shipments = { cost: LOJA.frete, mode: "not_specified" };

  try {
    const r = await fetch("https://api.mercadopago.com/checkout/preferences", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(preferencia)
    });
    const mp = await r.json();
    if (!r.ok || !mp.init_point) {
      console.error("Erro Mercado Pago:", JSON.stringify(mp));
      return resposta(502, { erro: "Não foi possível iniciar o pagamento. Tente de novo." });
    }
    return resposta(200, { url: mp.init_point });
  } catch (e) {
    console.error(e);
    return resposta(500, { erro: "Erro ao iniciar o pagamento." });
  }
};
