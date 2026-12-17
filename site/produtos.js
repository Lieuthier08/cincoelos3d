
const LOJA = {
  nome: "Cinco Elos 3D",
  slogan: "Itens decorativos para aquários",
 
  whatsapp: "5581988779191",
  instagram: "",           
  mensagemInicial: "Olá! Gostaria de fazer um pedido:",
  
  frete: 0
};


const CATEGORIAS = [
  "Corais",
  "Polvos e bichinhos",
  "Bob Esponja e amigos",
  "Mergulhadores",
  "Piratas",
  "Sereias",
  "One Piece"
];


const PRODUTOS = [
  //Corais
  { nome: "Coral Rosa",     preco: 12.50, categoria: "Corais", foto: "imagens/coral-rosa.jpg" },
  { nome: "Coral Verde",    preco: 12.50, categoria: "Corais", foto: "imagens/coral-verde.jpg" },
  { nome: "Coral Azul",     preco: 12.50, categoria: "Corais", foto: "imagens/coral-azul.jpg" },
  { nome: "Coral Vermelho", preco: 12.50, categoria: "Corais", foto: "imagens/coral-vermelho.jpg" },
  { nome: "Coral Degrade azul-laranja", preco: 12.50, categoria: "Corais", foto: "imagens/coral-degrade-azul-laranja.jpg" },
  { nome: "Coral Degrade azul-lilas", preco: 12.50, categoria: "Corais", foto: "imagens/coral-degrade-azul-lilas.jpg" },
  { nome: "Coral Degrade azul-verde", preco: 12.50, categoria: "Corais", foto: "imagens/coral-degrade-azul-verde.jpg" },
  { nome: "Coral Degrade Laranja-azul", preco: 12.50, categoria: "Corais", foto: "imagens/coral-degrade-laranja-azul.jpg" },


  //Polvos e bichinhos
  { nome: "Axolote",            preco: 10.00, categoria: "Polvos e bichinhos", foto: "imagens/axolote.jpg" },
  { nome: "Polvo Verde (P)",    preco: 12.00, categoria: "Polvos e bichinhos", foto: "imagens/polvo-verde.jpg" },
  { nome: "Polvo Roxo (P)",     preco: 12.00, categoria: "Polvos e bichinhos", foto: "imagens/polvo-roxo.jpg" },
  { nome: "Polvo Bicolor (P)",  preco: 12.00, categoria: "Polvos e bichinhos", foto: "imagens/polvo-bicolor.jpg" },
  { nome: "Polvo Laranja (G)",  preco: 22.00, categoria: "Polvos e bichinhos", foto: "imagens/polvo-laranja.jpg" },
  { nome: "Mini Arraia",        preco: 8.00,  categoria: "Polvos e bichinhos", foto: "imagens/mini-arraia.jpg" },
  { nome: "Arraia",             preco: 8.00,  categoria: "Polvos e bichinhos", foto: "imagens/10_arraia.jpg" },
  { nome: "Cavalo Marinho",      preco: 9.00,  categoria: "Polvos e bichinhos", foto: "imagens/cavalos_marinhos.jpg" },

  //Bob Esponja e amigos
  { nome: "Casa Bob (P)",      preco: 15.00, categoria: "Bob Esponja e amigos", foto: "imagens/casa-bob-p.jpg" },
  { nome: "Casa Bob (G)",      preco: 22.00, categoria: "Bob Esponja e amigos", foto: "imagens/casa-bob-g.jpg" },
  { nome: "Casa Lula Molusco", preco: 22.00, categoria: "Bob Esponja e amigos", foto: "imagens/casa-lula-molusco.jpg" },
  { nome: "Bob Esponja",       preco: 12.00, categoria: "Bob Esponja e amigos", foto: "imagens/bob-esponja.jpg" },
  { nome: "Lula Molusco",      preco: 11.00, categoria: "Bob Esponja e amigos", foto: "imagens/lula-molusco.jpg" },
  { nome: "Patrick",           preco: 12.00, categoria: "Bob Esponja e amigos", foto: "imagens/patrick.jpg" },
  { nome: "Sirigueijo",        preco: 12.00, categoria: "Bob Esponja e amigos", foto: "imagens/seu-sirigueijo-fundo-do-mar.jpg" },
  { nome: "Sandy Bochechas",   preco: 12.00, categoria: "Bob Esponja e amigos", foto: "imagens/imagem-sandy.jpg" },
  { nome: "Gary Caracol",   preco: 11.00, categoria: "Bob Esponja e amigos", foto: "imagens/caracol_gary.jpg" },


  // Mergulhadores
  { nome: "Mergulhador (G)", preco: 20.00, categoria: "Mergulhadores", foto: "imagens/mergulhador-g.jpg" },
  { nome: "Mergulhador (P)", preco: 15.00, categoria: "Mergulhadores", foto: "imagens/mergulhador-p.jpg" },
  { nome: "Mergulhador Cinza", preco: 15.00, categoria: "Mergulhadores", foto: "imagens/mergulhador_cinza.jpg" },
  { nome: "Mergulhador Verde", preco: 15.00, categoria: "Mergulhadores", foto: "imagens/mergulhador_verde.jpg" },

  //Piratas
  { nome: "Pirata Capitão",    preco: 17.00, categoria: "Piratas", foto: "imagens/pirata-capitao.jpg" },
  { nome: "Pirata Cozinheiro", preco: 17.00, categoria: "Piratas", foto: "imagens/pirata-cozinheiro.jpg" },
  { nome: "Pirata Atirador",   preco: 17.00, categoria: "Piratas", foto: "imagens/pirata-atirador.jpg" },
  { nome: "Pirata Vigia",      preco: 17.00, categoria: "Piratas", foto: "imagens/pirata-vigia.jpg" },
  { nome: "Pirata Espadachim", preco: 17.00, categoria: "Piratas", foto: "imagens/pirata-espadachim.jpg" },
  { nome: "Pirata Marreta",    preco: 17.00, categoria: "Piratas", foto: "imagens/pirata-marreta.jpg" },
  { nome: "Jack Sparrow",      preco: 22.00, categoria: "Piratas", foto: "imagens/jack-sparrow.jpg" },
  { nome: "Navio Pirata",      preco: 17.00, categoria: "Piratas", foto: "imagens/navio_pirata.jpg" },

  //Sereias
  
  { nome: "Sereia (M)",        preco: 17.00, categoria: "Sereias", foto: "imagens/sereia-m.jpg" },
  { nome: "Ariel (G)",         preco: 20.00, categoria: "Sereias", foto: "imagens/ariel-g.jpg" },
  { nome: "Sereia (G)",        preco: 22.00, categoria: "Sereias", foto: "imagens/sereia.jpg" },


  //One Piece
  { nome: "Luffy (G)",         preco: 12.00, categoria: "One Piece", foto: "imagens/luffy.jpg" },
  { nome: "Barco One Piece Bode", preco: 20.00, categoria: "One Piece", foto: "imagens/navio_thousand_sunny.jpg" },
  { nome: "Barco One Piece Urso", preco: 17.00, categoria: "One Piece", foto: "imagens/navio_going_merry.jpg" },
  { nome: "Barco One Piece Caveira", preco: 17.00, categoria: "One Piece", foto: "imagens/barco_caveira.jpg" },
];


if (typeof module !== "undefined") { module.exports = { LOJA, PRODUTOS }; }
