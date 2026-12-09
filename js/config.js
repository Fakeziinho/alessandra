/* =====================================================================
   TUDO O QUE VOCÊ PODE PERSONALIZAR ESTÁ NESTE ARQUIVO.
   Edite apenas o texto entre aspas. Mantenha as vírgulas.
   ===================================================================== */
window.CONFIG = {
  nome: "Alessandra",
  nomeCompleto: "de Almeida Oliveira",   // deixe "" para mostrar só o primeiro nome
  assinatura: "Wilton Lucas Santos Figueiredo",                      // coloque seu nome ou apelido aqui

  sonsDoEnvelope: true,                  // som suave de papel ao abrir

  abertura: {
    titulo: "Preparei uma coisinha para você...",
    instrucao: "Toque para abrir ❤️",
    destinatario: "para Alessandra",
  },

  introducao: {
    antes: "Para",
    texto: "uma pessoa que chegou há pouco tempo, mas que já conseguiu ocupar um espaço tão bonito na minha vida.",
    foto: "assets/img/retrato-branco.webp",
    alt: "Alessandra de blusa branca com laço, olhando para a câmera",
  },

  /* Opcional: um trecho curto da mensagem que ELA te enviou, com as
     palavras exatas dela. Enquanto estiver vazio, nada aparece. */
  mensagemDela: {
    titulo: "Você me escreveu",
    trecho: "",
  },

  galeria: {
    titulo: "Você, em alguns instantes",
    subtitulo: "Toque em uma foto para ver de perto.",
    /* formato: "polaroid", "solta" (sem borda) ou "filme" (tira de filme).
       Para adicionar uma foto, copie um bloco { ... }, e troque o arquivo. */
    fotos: [
      { arquivo: "assets/img/colar-infinito.webp", formato: "polaroid", legenda: "um infinito no colar", alt: "Alessandra no carro, com um colar de infinito" },
      { arquivo: "assets/img/saia-florida.webp",   formato: "solta",    legenda: "um jardim inteiro na saia (Gostei achei bonito esse vestido)", alt: "Foto no espelho, de saia longa florida" },
      { arquivo: "assets/img/no-carro.webp",       formato: "polaroid", legenda: "esse olhar calmo (farmando aura KKKK)", alt: "Alessandra no carro, de tranças e blusa preta" },
      { arquivo: "assets/img/vestido-preto.webp",    formato: "filme", legenda: "elegante sem esforço (seloko linda demais)", alt: "Foto no espelho, de vestido preto e tênis branco" },
      { arquivo: "assets/img/vestido-vermelho.webp", formato: "filme", legenda: "e esse vermelho? (COMBINOU PAKAS)", alt: "Foto no espelho, de vestido vermelho" },
      { arquivo: "assets/img/preto-e-branco.webp",   formato: "filme", legenda: "linda até sem cor (FILTRO ESCURO KKKKKKKKKK)", alt: "Foto no espelho em preto e branco, de jaqueta jeans" },
    ],
  },

  carta: {
    saudacao: "Alessandra,",
    /* Cada linha entre aspas é um parágrafo. Reescreva com as suas palavras. */
    paragrafos: [
      "Faz mais ou menos um mês que a gente conversa. É pouco tempo, eu sei, e mesmo assim já tem coisa que eu não quero guardar só comigo.",
      "O que eu sinto por você, não é aquela paixão momentânea ou, apenas um sentimento, Na verdade, eu sinto que com você eu posso ser fraco, posso ser simplesmente eu, eu amo essa sensação com você.",
      "No dia 08/12 quando você fez aquele texto, eu não apenas fiquei feliz e com vergonha, eu senti que eu quero ter um futuro com você, compartilhar a vida com você, eu simplesmente chorei... de amor nesse dia PORQUE EU TE AMOOOOOOOoO",
      "Eu admiro esse seu jeito de prestar atenção, de se preocupar, de tentar entender e de não ter medo de demonstrar carinho. Simplesmente eu amo seu jeito de ser, de falar comigo, EU AMOOOOOOOOOOOO TUDOOOOOOOO SEU",
      "Acho bonito, e um pouco surpreendente, como alguém que chegou há tão pouco tempo já desperta tanta coisa boa em mim (FARMOU MUITA AURA VIUU KAKAKA). Não vou fingir que já sei tudo sobre você. Ainda tem muito para descobrir, e POR ISSO ESTOU MUITO ANSIOSO PARA SABER MAIS E MAIS MUHAHAHAHAH",
      "Sem pressa. Quero continuar te conhecendo no nosso tempo e principalmente no SEU TEMPO VIU PRINCESA, e ver o que a gente consegue construir juntos. E quando o dia difícil for o seu, quero estar por perto do mesmo jeito.",
      "Obrigado por ter cuidado de mim. Sou muito grato por ter te encontrado.",
    ],
    despedida: "Com carinho,",
  },

  declaracao: {
    frase: "Algumas pessoas chegam sem fazer barulho, mas acabam se tornando uma das partes mais bonitas dos nossos dias.",
    mensagemFinal: "Eu não sei tudo o que vem pela frente, e tudo bem. Sei que hoje você é uma parte linda dos meus dias, e eu gostaria muito de continuar fazendo parte dos seus.",
    foto: "assets/img/retrato-branco.webp",
    encerramento: "isso é só o começo",
    reabrir: "Ver a carta desde o início",
  },

  musica: {
    arquivo: "assets/audio/until-i-found-you.mp3",
    titulo: "Until I Found You",
    artista: "Stephen Sanchez",
    volumeInicial: 0.6,
  },
};
