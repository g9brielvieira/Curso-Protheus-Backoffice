/* Quiz data — gerado automaticamente */
const quizData = {
  "mod1": [
    {
      "q": "Qual tabela armazena os títulos do contas a RECEBER?",
      "options": [
        "SE2",
        "SE1",
        "SE5",
        "SED"
      ],
      "correct": 1
    },
    {
      "q": "O que a natureza financeira (SED) carrega que é essencial para a contabilização?",
      "options": [
        "O nome do cliente",
        "As contas contábeis de débito e crédito",
        "O saldo do banco",
        "O número do cheque"
      ],
      "correct": 1
    },
    {
      "q": "Um título com E1_SALDO = 0 significa que:",
      "options": [
        "O registro foi deletado",
        "O título está quitado/baixado mas o registro permanece para histórico",
        "Houve erro no lançamento",
        "O título nunca foi gerado"
      ],
      "correct": 1
    },
    {
      "q": "Qual tabela registra o movimento bancário (entradas e saídas das contas)?",
      "options": [
        "SE1",
        "SE5",
        "SEA",
        "SX5"
      ],
      "correct": 1
    },
    {
      "q": "O tipo de título 'RA' geralmente representa:",
      "options": [
        "Recibo de adiantamento",
        "Nota fiscal",
        "Boleto bancário",
        "Multa"
      ],
      "correct": 0
    }
  ],
  "mod2": [
    {
      "q": "O que distingue as 3 parcelas de uma mesma nota fiscal em SE1?",
      "options": [
        "O campo E1_NUM",
        "O campo E1_PARCELA",
        "O campo E1_CLIENTE",
        "O campo E1_FILIAL"
      ],
      "correct": 1
    },
    {
      "q": "O campo E1_SALDO representa:",
      "options": [
        "O valor original do título",
        "Quanto ainda falta receber do título",
        "O total já recebido",
        "O valor dos juros"
      ],
      "correct": 1
    },
    {
      "q": "Qual a diferença entre E1_VENCTO e E1_VENCREA?",
      "options": [
        "São idênticos",
        "VENCREA é o vencimento ajustado para dia útil",
        "VENCTO é em outra moeda",
        "VENCREA é o vencimento da parcela anterior"
      ],
      "correct": 1
    },
    {
      "q": "Um título do tipo 'RA' em SE1 normalmente representa:",
      "options": [
        "Uma multa",
        "Um adiantamento de cliente",
        "Uma nota fiscal de saída",
        "Um boleto"
      ],
      "correct": 1
    },
    {
      "q": "Os títulos de contas a receber normalmente nascem de:",
      "options": [
        "Digitação manual obrigatória",
        "Geração automática pelo faturamento ao emitir NF a prazo",
        "Importação do banco",
        "Lançamento contábil"
      ],
      "correct": 1
    }
  ],
  "mod3": [
    {
      "q": "O campo E2_FORNECE no SE2 é o equivalente a qual campo do SE1?",
      "options": [
        "E1_NUM",
        "E1_CLIENTE",
        "E1_VALOR",
        "E1_NATUREZ"
      ],
      "correct": 1
    },
    {
      "q": "Quando você paga um fornecedor de serviço com IRRF, o valor retido:",
      "options": [
        "É descontado e some",
        "Vira um título a pagar para o governo (recolhimento)",
        "É devolvido ao fornecedor depois",
        "Não afeta o financeiro"
      ],
      "correct": 1
    },
    {
      "q": "O que é um 'borderô' no contas a pagar?",
      "options": [
        "Um tipo de título",
        "Um lote de pagamento agrupando vários títulos",
        "Uma natureza financeira",
        "Um relatório contábil"
      ],
      "correct": 1
    },
    {
      "q": "O flag E2_LA = 'S' indica que o título:",
      "options": [
        "Está em atraso",
        "Já foi contabilizado",
        "Foi cancelado",
        "É de longo prazo"
      ],
      "correct": 1
    },
    {
      "q": "O arquivo CNAB de remessa serve para:",
      "options": [
        "Conciliar o estoque",
        "Enviar instruções de pagamento ao banco",
        "Calcular impostos",
        "Gerar a DRE"
      ],
      "correct": 1
    }
  ],
  "mod4": [
    {
      "q": "A tabela SE5 representa:",
      "options": [
        "Os saldos consolidados das contas",
        "O movimento bancário (extrato interno) detalhado",
        "O plano de contas",
        "Os títulos a receber"
      ],
      "correct": 1
    },
    {
      "q": "A tabela SE8 guarda:",
      "options": [
        "Cada movimento individual",
        "O saldo consolidado de cada conta corrente",
        "Os cheques",
        "As naturezas"
      ],
      "correct": 1
    },
    {
      "q": "E5_RECPAG = 'P' indica:",
      "options": [
        "Um recebimento",
        "Um pagamento (saída de dinheiro)",
        "Uma provisão",
        "Um título pendente"
      ],
      "correct": 1
    },
    {
      "q": "Fazer DELETE direto em SE5 causa qual problema?",
      "options": [
        "Nenhum",
        "Dessincroniza o saldo da SE8",
        "Apaga o plano de contas",
        "Trava o faturamento"
      ],
      "correct": 1
    },
    {
      "q": "Uma transferência entre dois bancos da empresa gera em SE5:",
      "options": [
        "Um único movimento",
        "Dois movimentos: um P na origem e um R no destino",
        "Nenhum movimento",
        "Apenas um movimento contábil"
      ],
      "correct": 1
    }
  ],
  "mod5": [
    {
      "q": "Numa baixa de recebimento, o que acontece com o saldo do banco (SE8)?",
      "options": [
        "Diminui",
        "Aumenta",
        "Não muda",
        "É deletado"
      ],
      "correct": 1
    },
    {
      "q": "A tabela SEA registra:",
      "options": [
        "O plano de contas",
        "O detalhe de como a baixa foi composta (juros, multa, desconto, banco)",
        "Os saldos contábeis",
        "As naturezas financeiras"
      ],
      "correct": 1
    },
    {
      "q": "Título de R$ 1.000 recebido com R$ 50 de juros. Quanto baixa do saldo do título?",
      "options": [
        "R$ 1.050",
        "R$ 1.000",
        "R$ 950",
        "R$ 50"
      ],
      "correct": 1
    },
    {
      "q": "Para corrigir uma baixa feita errada, o correto é:",
      "options": [
        "DELETE direto em SE5",
        "Estornar a baixa (reverte saldo, SE5, SE8 e contábil)",
        "Editar o E1_SALDO na mão",
        "Criar um novo título"
      ],
      "correct": 1
    },
    {
      "q": "Numa baixa por compensação de adiantamento:",
      "options": [
        "Há entrada de dinheiro no banco agora",
        "Não há movimento bancário agora; o adiantamento já entrara antes",
        "O título é deletado",
        "Gera-se um novo adiantamento"
      ],
      "correct": 1
    }
  ],
  "mod6": [
    {
      "q": "O fluxo de caixa projetado parte de qual valor como ponto inicial?",
      "options": [
        "Zero",
        "O saldo atual em bancos (SE8)",
        "O total de títulos a receber",
        "O lucro do mês"
      ],
      "correct": 1
    },
    {
      "q": "Títulos a pagar (SE2) entram no fluxo como:",
      "options": [
        "Entradas previstas",
        "Saídas previstas",
        "Saldo inicial",
        "Realizado apenas"
      ],
      "correct": 1
    },
    {
      "q": "Qual a diferença entre fluxo realizado e projetado?",
      "options": [
        "Nenhuma",
        "Realizado = o que já aconteceu; projetado = o que deve acontecer",
        "Realizado é mais distante no tempo",
        "Projetado só usa SE8"
      ],
      "correct": 1
    },
    {
      "q": "As naturezas (SED) no fluxo de caixa servem para:",
      "options": [
        "Calcular impostos",
        "Classificar as linhas por categoria (vendas, salários, impostos...)",
        "Definir o vencimento",
        "Gerar o boleto"
      ],
      "correct": 1
    },
    {
      "q": "Incluir pedidos de venda já faturados E os títulos gerados por eles no mesmo fluxo causa:",
      "options": [
        "Maior precisão",
        "Dupla contagem do mesmo valor",
        "Erro de licença",
        "Nada"
      ],
      "correct": 1
    }
  ],
  "mod7": [
    {
      "q": "Ao emitir uma NF de venda a prazo no faturamento, o que acontece no financeiro?",
      "options": [
        "Nada",
        "Gera-se automaticamente título(s) em SE1",
        "Gera-se título em SE2",
        "Baixa-se um título"
      ],
      "correct": 1
    },
    {
      "q": "A entrada de uma NF de compra a prazo gera:",
      "options": [
        "Título a receber (SE1)",
        "Título a pagar (SE2) + retenções",
        "Movimento bancário apenas",
        "Lançamento contábil apenas"
      ],
      "correct": 1
    },
    {
      "q": "Qual LP padrão contabiliza o pagamento de fornecedor (baixa de SE2)?",
      "options": [
        "540",
        "550",
        "580",
        "501"
      ],
      "correct": 1
    },
    {
      "q": "O que fornece as contas contábeis usadas na contabilização de uma baixa?",
      "options": [
        "O cliente",
        "A natureza financeira (SED)",
        "O banco",
        "O tipo de título"
      ],
      "correct": 1
    },
    {
      "q": "Para rastrear a origem de um título misterioso, qual NÃO é uma boa pista?",
      "options": [
        "O tipo (E1_TIPO)",
        "A natureza (E1_NATUREZ)",
        "A cor da tela",
        "O histórico (E1_HIST)"
      ],
      "correct": 2
    }
  ],
  "mod8": [
    {
      "q": "Para incluir títulos a pagar programaticamente, usa-se ExecAuto de qual rotina?",
      "options": [
        "MATA950",
        "FINA050",
        "CTBA200",
        "MATA460"
      ],
      "correct": 1
    },
    {
      "q": "Por que declarar e checar lMsErroAuto ao usar ExecAuto?",
      "options": [
        "Para acelerar a execução",
        "Para detectar se a operação falhou e evitar gravar dados inválidos",
        "Para gerar o boleto",
        "É opcional e irrelevante"
      ],
      "correct": 1
    },
    {
      "q": "Fazer UPDATE direto em SE8 para corrigir saldo é problemático porque:",
      "options": [
        "É lento",
        "Não há movimento (SE5) que justifique, e o recálculo reverte a alteração",
        "Exige licença",
        "Apaga o plano de contas"
      ],
      "correct": 1
    },
    {
      "q": "Num PE de baixa (FA070BX), o cuidado essencial é:",
      "options": [
        "Mudar a cor da tela",
        "Manter a coerência: valor do título + acréscimos − decréscimos = valor movimentado",
        "Deletar o título",
        "Ignorar a contabilização"
      ],
      "correct": 1
    },
    {
      "q": "Antes de gravar um título via customização, é essencial validar:",
      "options": [
        "A fonte da tela",
        "A natureza e suas contas contábeis (SED)",
        "O nome do usuário",
        "A data do sistema operacional"
      ],
      "correct": 1
    }
  ]
};
