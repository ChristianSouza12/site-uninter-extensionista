
    const btnMensagem = document.getElementById('btnMensagem');
    const mensagem = document.getElementById('mensagem');
    const perguntaQuiz = document.getElementById('perguntaQuiz');
    const opcoesQuiz = document.getElementById('opcoesQuiz');
    const resultadoQuiz = document.getElementById('resultadoQuiz');
    const progressoQuiz = document.getElementById('progressoQuiz');
    const btnResponder = document.getElementById('btnResponder');

    const perguntas = [
      {
        pergunta: 'Qual atitude é mais segura na internet?',
        opcoes: [
          'Clicar em qualquer link recebido por mensagem',
          'Verificar se o site é confiável antes de informar dados',
          'Compartilhar sua senha com conhecidos'
        ],
        correta: 1
      },
      {
        pergunta: 'Ao criar uma senha, o ideal é:',
        opcoes: [
          'Usar uma senha fácil como 123456',
          'Usar uma senha forte e não compartilhar com outras pessoas',
          'Anotar a senha em qualquer papel e deixar visível'
        ],
        correta: 1
      },
      {
        pergunta: 'Para pesquisar uma informação no Google, você deve:',
        opcoes: [
          'Digitar o assunto com clareza na busca',
          'Esperar o celular adivinhar sozinho',
          'Abrir apenas redes sociais'
        ],
        correta: 0
      },
      {
        pergunta: 'Antes de baixar um aplicativo, o mais seguro é:',
        opcoes: [
          'Baixar de qualquer link enviado por desconhecidos',
          'Baixar apenas pela loja oficial do celular',
          'Pedir para qualquer pessoa instalar'
        ],
        correta: 1
      },
      {
        pergunta: 'No WhatsApp, ao receber uma mensagem suspeita, você deve:',
        opcoes: [
          'Clicar no link imediatamente',
          'Encaminhar para todos os contatos',
          'Desconfiar e verificar antes de abrir'
        ],
        correta: 2
      },
      {
        pergunta: 'Qual dessas opções ajuda a proteger seus dados?',
        opcoes: [
          'Não informar dados pessoais em sites desconhecidos',
          'Compartilhar CPF em qualquer promoção',
          'Usar a mesma senha para tudo e contar para amigos'
        ],
        correta: 0
      },
      {
        pergunta: 'Para criar um e-mail, você precisa:',
        opcoes: [
          'Escolher um serviço de e-mail e preencher seus dados',
          'Ter obrigatoriamente um computador caro',
          'Pagar para cada mensagem enviada'
        ],
        correta: 0
      },
      {
        pergunta: 'Quando um site parece estranho, o ideal é:',
        opcoes: [
          'Continuar normalmente e informar seus dados',
          'Sair do site e buscar uma fonte confiável',
          'Ignorar todos os avisos do navegador'
        ],
        correta: 1
      },
      {
        pergunta: 'Uma boa prática ao usar tecnologia é:',
        opcoes: [
          'Pedir ajuda quando tiver dúvida',
          'Mexer sem atenção em qualquer configuração',
          'Confiar em qualquer mensagem recebida'
        ],
        correta: 0
      },
      {
        pergunta: 'A inclusão digital ajuda as pessoas a:',
        opcoes: [
          'Ter mais acesso à informação e comunicação',
          'Usar menos conhecimento no dia a dia',
          'Evitar qualquer contato com tecnologia'
        ],
        correta: 0
      }
    ];

    let indiceAtual = 0;

    btnMensagem.addEventListener('click', function () {
      mensagem.textContent = 'Você é capaz de aprender tecnologia no seu tempo. Continue praticando.';
    });

    function carregarPergunta() {
      const atual = perguntas[indiceAtual];
      perguntaQuiz.textContent = atual.pergunta;
      opcoesQuiz.innerHTML = '';
      resultadoQuiz.textContent = '';
      progressoQuiz.textContent = `Pergunta ${indiceAtual + 1} de ${perguntas.length}`;

      atual.opcoes.forEach((opcao, index) => {
        const label = document.createElement('label');
        label.innerHTML = `<input type="radio" name="pergunta" value="${index}"> ${opcao}`;
        opcoesQuiz.appendChild(label);
      });
    }

    btnResponder.addEventListener('click', function () {
      const respostaSelecionada = document.querySelector('input[name="pergunta"]:checked');

      if (!respostaSelecionada) {
        resultadoQuiz.textContent = 'Selecione uma opção antes de responder.';
        return;
      }

      const resposta = Number(respostaSelecionada.value);

      if (resposta === perguntas[indiceAtual].correta) {
        resultadoQuiz.textContent = 'Resposta correta.';

        setTimeout(() => {
          indiceAtual++;

          if (indiceAtual < perguntas.length) {
            carregarPergunta();
          } else {
            perguntaQuiz.textContent = 'Parabéns! Você concluiu o quiz de inclusão digital.';
            opcoesQuiz.innerHTML = '';
            resultadoQuiz.textContent = 'Você finalizou todas as 10 perguntas com sucesso.';
            progressoQuiz.textContent = 'Quiz concluído.';
            btnResponder.style.display = 'none';
          }
        }, 800);
      } else {
        resultadoQuiz.textContent = 'Resposta incorreta. Tente novamente para avançar.';
      }
    });

    carregarPergunta();
  