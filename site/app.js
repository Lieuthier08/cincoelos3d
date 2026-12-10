

const brl = n => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const $ = id => document.getElementById(id);


let carrinho = {};
try { carrinho = JSON.parse(localStorage.getItem("carrinho") || "{}"); } catch (e) { carrinho = {}; }
const salvar = () => { try { localStorage.setItem("carrinho", JSON.stringify(carrinho)); } catch (e) {} };
const achar = nome => PRODUTOS.find(p => p.nome === nome);


Object.keys(carrinho).forEach(n => { if (!achar(n)) delete carrinho[n]; });


document.title = `${LOJA.nome} | ${LOJA.slogan}`;
$("marca").textContent = LOJA.nome;
$("rodapeTexto").textContent = `${LOJA.nome} · ${LOJA.slogan}. Pedidos pelo WhatsApp.`;
if (LOJA.instagram) { $("linkInsta").href = LOJA.instagram; $("linkInsta").hidden = false; }


let categoriaAtual = "Todos";
function desenharFiltros() {
  $("filtros").innerHTML = ["Todos", ...CATEGORIAS].map(c =>
    `<button class="filtro" role="tab" aria-selected="${c === categoriaAtual}" data-cat="${c}">${c}</button>`
  ).join("");
}
$("filtros").addEventListener("click", e => {
  const b = e.target.closest(".filtro");
  if (!b) return;
  categoriaAtual = b.dataset.cat;
  desenharFiltros();
  desenharProdutos();
});


function desenharProdutos() {
  const lista = PRODUTOS.filter(p => categoriaAtual === "Todos" || p.categoria === categoriaAtual);
  $("grade").innerHTML = lista.map(p => `
    <article class="produto">
      <img src="${p.foto}" alt="${p.nome}" loading="lazy">
      <div class="produto-info">
        <h3>${p.nome}</h3>
        <span class="preco">${brl(p.preco)}</span>
        <button class="btn-add" data-nome="${p.nome}" ${p.esgotado ? "disabled" : ""}>
          ${p.esgotado ? "Esgotado" : "Adicionar"}
        </button>
      </div>
    </article>`).join("");
}
$("grade").addEventListener("click", e => {
  const b = e.target.closest(".btn-add");
  if (!b || b.disabled) return;
  carrinho[b.dataset.nome] = (carrinho[b.dataset.nome] || 0) + 1;
  salvar(); desenharCarrinho();
  b.textContent = "Adicionado ✓"; b.classList.add("ok");
  setTimeout(() => { b.textContent = "Adicionar"; b.classList.remove("ok"); }, 900);
});


const entregaSelecionada = () => document.querySelector('input[name="entrega"]:checked').value;
const freteAtual = () => (entregaSelecionada() === "entrega" ? (LOJA.frete || 0) : 0);

function desenharCarrinho() {
  const nomes = Object.keys(carrinho);
  let sub = 0, qtdTotal = 0;
  $("itens").innerHTML = nomes.length ? nomes.map(n => {
    const p = achar(n), q = carrinho[n];
    sub += p.preco * q; qtdTotal += q;
    return `<li class="item">
      <img src="${p.foto}" alt="">
      <div><div class="item-nome">${p.nome}</div><div class="item-preco">${brl(p.preco)} cada</div></div>
      <div class="qtd">
        <button type="button" data-acao="menos" data-nome="${n}" aria-label="Diminuir">−</button>
        <span>${q}</span>
        <button type="button" data-acao="mais" data-nome="${n}" aria-label="Aumentar">+</button>
      </div></li>`;
  }).join("") : `<li class="vazio">Seu carrinho está vazio. Escolha um produto para começar.</li>`;

  const frete = freteAtual();
  $("subtotal").textContent = brl(sub);
  $("linhaFrete").hidden = entregaSelecionada() !== "entrega";
  $("valorFrete").textContent = frete > 0 ? brl(frete) : "a combinar";
  $("total").textContent = brl(sub + frete);
  $("contador").textContent = qtdTotal;
  $("enviar").disabled = !nomes.length;
}
$("itens").addEventListener("click", e => {
  const b = e.target.closest("button[data-acao]");
  if (!b) return;
  const n = b.dataset.nome;
  carrinho[n] += b.dataset.acao === "mais" ? 1 : -1;
  if (carrinho[n] <= 0) delete carrinho[n];
  salvar(); desenharCarrinho();
});
$("limpar").addEventListener("click", () => { carrinho = {}; salvar(); desenharCarrinho(); });

document.querySelectorAll('input[name="entrega"]').forEach(r => r.addEventListener("change", () => {
  $("boxEndereco").hidden = entregaSelecionada() !== "entrega";
  desenharCarrinho();
}));

function abrir(sim) {
  $("gaveta").classList.toggle("aberta", sim);
  $("gaveta").setAttribute("aria-hidden", String(!sim));
  $("fundo").hidden = !sim;
}
$("abrirCarrinho").addEventListener("click", () => abrir(true));
$("fecharCarrinho").addEventListener("click", () => abrir(false));
$("fundo").addEventListener("click", () => abrir(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") abrir(false); });


function mostrarErro(msg) { $("erro").textContent = msg; $("erro").hidden = !msg; }

function lerCliente() {
  const c = {
    nome: $("cNome").value.trim(),
    whatsapp: $("cZap").value.replace(/\D/g, ""),
    email: $("cEmail").value.trim(),
    entrega: entregaSelecionada(),
    endereco: $("cEndereco").value.trim(),
    obs: $("cObs").value.trim()
  };
  if (!c.nome) { mostrarErro("Informe seu nome."); $("cNome").focus(); return null; }
  if (c.whatsapp.length < 10) { mostrarErro("Informe seu WhatsApp com DDD."); $("cZap").focus(); return null; }
  if (c.entrega === "entrega" && !c.endereco) { mostrarErro("Informe o endereço de entrega."); $("cEndereco").focus(); return null; }
  mostrarErro("");
  return c;
}


$("formPedido").addEventListener("submit", e => e.preventDefault());


$("enviar").addEventListener("click", () => {
  const cliente = lerCliente();
  if (!cliente) return;
  let sub = 0;
  const linhas = Object.keys(carrinho).map(n => {
    const p = achar(n), q = carrinho[n];
    sub += p.preco * q;
    return `• ${q}x ${p.nome} - ${brl(p.preco * q)}`;
  });
  const frete = freteAtual();
  const msg = [
    LOJA.mensagemInicial, "", ...linhas, "",
    `Total: ${brl(sub + frete)}${cliente.entrega === "entrega" && !frete ? " (frete a combinar)" : ""}`, "",
    `Nome: ${cliente.nome}`,
    cliente.entrega === "entrega" ? `Entrega em: ${cliente.endereco}` : "Retirada",
    cliente.obs ? `Obs.: ${cliente.obs}` : ""
  ].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");
  window.open(`https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
});

desenharFiltros();
desenharProdutos();
desenharCarrinho();
