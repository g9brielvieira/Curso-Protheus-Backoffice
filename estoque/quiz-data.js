/* Quiz data — gerado automaticamente */
const quizData = {
  "mod1": [
    {
      "q": "As três perguntas que o estoque responde são:",
      "options": [
        "Quem, quando, por quê",
        "O que tenho, onde está, quanto custa",
        "Preço, prazo, fornecedor",
        "Débito, crédito, saldo"
      ],
      "correct": 1
    },
    {
      "q": "A tabela SB2 armazena:",
      "options": [
        "Os movimentos",
        "Os saldos por produto/armazém",
        "O cadastro de produtos",
        "Os fornecedores"
      ],
      "correct": 1
    },
    {
      "q": "A tabela SD3 armazena:",
      "options": [
        "Os saldos",
        "Os movimentos de estoque (entradas/saídas)",
        "Os clientes",
        "As notas fiscais"
      ],
      "correct": 1
    },
    {
      "q": "O saldo (SB2) é:",
      "options": [
        "Digitado manualmente",
        "Materializado — a soma dos movimentos (SD3)",
        "Aleatório",
        "Vindo do banco"
      ],
      "correct": 1
    },
    {
      "q": "Por que o custo do estoque é crítico?",
      "options": [
        "Não é crítico",
        "É a base do CMV, que define margem e lucro da empresa",
        "Só afeta o cadastro",
        "Só importa no inventário"
      ],
      "correct": 1
    }
  ],
  "mod2": [
    {
      "q": "O cadastro de produtos (SB1) é:",
      "options": [
        "Usado só pelo estoque",
        "Um dado mestre compartilhado por compras, faturamento, estoque, produção e fiscal",
        "Apenas fiscal",
        "Irrelevante"
      ],
      "correct": 1
    },
    {
      "q": "O campo B1_TIPO 'PA' indica:",
      "options": [
        "Matéria-prima",
        "Produto acabado (para venda)",
        "Material de consumo",
        "Serviço"
      ],
      "correct": 1
    },
    {
      "q": "O campo B1_RASTRO controla:",
      "options": [
        "O preço",
        "Rastreabilidade por lote ou número de série",
        "O fornecedor",
        "O armazém padrão"
      ],
      "correct": 1
    },
    {
      "q": "O NCM (B1_POSIPI) é crítico porque:",
      "options": [
        "Define a cor",
        "Determina alíquotas de impostos; errado causa imposto errado e rejeição de NF-e",
        "É só decorativo",
        "Controla o saldo"
      ],
      "correct": 1
    },
    {
      "q": "A diferença entre custo standard (B1_CUSTD) e custo médio (SB2) é:",
      "options": [
        "São idênticos",
        "Standard é padrão/definido; médio é o real calculado das entradas",
        "Standard é o do fornecedor",
        "Médio é fixo"
      ],
      "correct": 1
    }
  ],
  "mod3": [
    {
      "q": "O campo B2_QATU representa:",
      "options": [
        "O saldo empenhado",
        "O saldo físico atual",
        "O custo",
        "O pedido de compra"
      ],
      "correct": 1
    },
    {
      "q": "Saldo disponível para venda = ?",
      "options": [
        "B2_QATU + B2_QEMP",
        "B2_QATU − B2_QEMP",
        "Apenas B2_QEMP",
        "B2_QATU × 2"
      ],
      "correct": 1
    },
    {
      "q": "O mesmo produto em vários armazéns:",
      "options": [
        "É proibido",
        "Tem um registro SB2 por produto+armazém",
        "Soma tudo num só registro",
        "Não existe"
      ],
      "correct": 1
    },
    {
      "q": "Para saber o saldo numa data passada, usa-se:",
      "options": [
        "SB1",
        "SB9 (saldos por data)",
        "SD3",
        "SBM"
      ],
      "correct": 1
    },
    {
      "q": "Saldo 'em poder de terceiros' (B2_QTERC) é:",
      "options": [
        "Material que não é nosso",
        "Material nosso que está fora (ex: em beneficiamento), ainda nosso ativo",
        "Estoque vendido",
        "Estoque bloqueado"
      ],
      "correct": 1
    }
  ],
  "mod4": [
    {
      "q": "Cada registro em SD3 representa:",
      "options": [
        "Um saldo",
        "Um movimento de estoque (entrada ou saída)",
        "Um produto",
        "Um armazém"
      ],
      "correct": 1
    },
    {
      "q": "O campo D3_TM (Tipo de Movimento) define:",
      "options": [
        "O preço",
        "Se o movimento é entrada ou saída e seu tratamento",
        "O fornecedor",
        "A data"
      ],
      "correct": 1
    },
    {
      "q": "Por convenção comum, TMs da faixa 0xx são:",
      "options": [
        "Saídas",
        "Entradas (aumentam o saldo)",
        "Transferências apenas",
        "Estornos"
      ],
      "correct": 1
    },
    {
      "q": "Uma transferência entre armazéns:",
      "options": [
        "Aumenta o total da empresa",
        "Reduz num armazém e aumenta noutro, sem mudar o total",
        "Some com o estoque",
        "Gera venda"
      ],
      "correct": 1
    },
    {
      "q": "Para reverter um movimento de estoque, o correto é:",
      "options": [
        "DELETE em SD3",
        "Estornar (gera movimento inverso, preserva auditoria)",
        "Editar o saldo SB2",
        "Mudar o D3_TM na mão"
      ],
      "correct": 1
    }
  ],
  "mod5": [
    {
      "q": "O custo médio é calculado como:",
      "options": [
        "O maior preço pago",
        "Valor total em estoque ÷ quantidade em estoque",
        "O preço da última compra",
        "O preço de venda"
      ],
      "correct": 1
    },
    {
      "q": "O que recalcula o custo médio?",
      "options": [
        "As saídas",
        "As entradas (trazem preço novo à média)",
        "As transferências",
        "Os inventários apenas"
      ],
      "correct": 1
    },
    {
      "q": "As saídas de estoque:",
      "options": [
        "Mudam o custo médio",
        "Usam o custo médio vigente (CMV), sem alterar a média dos que ficam",
        "Aumentam a média",
        "Zeram o custo"
      ],
      "correct": 1
    },
    {
      "q": "Por que um preço de entrada errado é catastrófico?",
      "options": [
        "Não é grave",
        "Entra na média e contamina o custo de todo o saldo, distorcendo CMV e resultado",
        "Só afeta uma unidade",
        "Corrige sozinho"
      ],
      "correct": 1
    },
    {
      "q": "A rotina de recálculo de custo (ex: MATA330):",
      "options": [
        "Apaga o estoque",
        "Reprocessa os movimentos em ordem cronológica e recompõe o custo",
        "Gera vendas",
        "Cria produtos"
      ],
      "correct": 1
    }
  ],
  "mod6": [
    {
      "q": "Por que o saldo do sistema diverge do físico?",
      "options": [
        "Nunca diverge",
        "Por perdas, furtos, movimentos não lançados, erros de unidade",
        "Por erro de licença",
        "Só por bugs"
      ],
      "correct": 1
    },
    {
      "q": "O 'congelamento' no inventário serve para:",
      "options": [
        "Parar o sistema",
        "Fotografar o saldo no instante da contagem, para comparar contra ele",
        "Bloquear vendas",
        "Apagar movimentos"
      ],
      "correct": 1
    },
    {
      "q": "Inventário rotativo (cíclico):",
      "options": [
        "Conta tudo de uma vez parando a operação",
        "Conta partes continuamente, sem parar a operação",
        "Não existe",
        "É só anual"
      ],
      "correct": 1
    },
    {
      "q": "Uma falta de estoque no inventário gera:",
      "options": [
        "Um ganho",
        "Uma perda (despesa) que contabiliza e afeta o resultado",
        "Nada",
        "Uma venda"
      ],
      "correct": 1
    },
    {
      "q": "Os ajustes de inventário no Protheus:",
      "options": [
        "Não afetam custo nem contábil",
        "São movimentos de estoque (TM de ajuste) que afetam custo e contabilização",
        "Apagam o produto",
        "São só visuais"
      ],
      "correct": 1
    }
  ],
  "mod7": [
    {
      "q": "A NF de entrada (compra) gera no estoque:",
      "options": [
        "Saída",
        "Entrada (aumenta saldo) e recalcula custo médio",
        "Nada",
        "Só contábil"
      ],
      "correct": 1
    },
    {
      "q": "A NF de saída (venda) gera no estoque:",
      "options": [
        "Entrada",
        "Saída (reduz saldo) e apura o CMV",
        "Transferência",
        "Inventário"
      ],
      "correct": 1
    },
    {
      "q": "A produção movimenta o estoque:",
      "options": [
        "Só com entrada",
        "Consumindo MP (saída) e gerando PA (entrada)",
        "Só com saída",
        "Não movimenta"
      ],
      "correct": 1
    },
    {
      "q": "A saída por venda contabiliza tipicamente:",
      "options": [
        "D Estoque / C CMV",
        "D CMV / C Estoque",
        "D Receita / C Caixa",
        "D Fornecedor / C Estoque"
      ],
      "correct": 1
    },
    {
      "q": "O valor do estoque (soma de B2_VATU1) deveria bater com:",
      "options": [
        "O saldo de caixa",
        "O saldo da conta de estoque na contabilidade (CT3)",
        "O total de vendas",
        "O custo standard"
      ],
      "correct": 1
    }
  ],
  "mod8": [
    {
      "q": "Para gerar uma movimentação interna de estoque via ExecAuto, usa-se:",
      "options": [
        "MATA460",
        "MATA240",
        "FINA050",
        "CTBA200"
      ],
      "correct": 1
    },
    {
      "q": "Num movimento custom, o que comanda sinal, custo e contábil?",
      "options": [
        "A cor",
        "O TM (D3_TM)",
        "O nome do usuário",
        "A data do SO"
      ],
      "correct": 1
    },
    {
      "q": "Fazer UPDATE direto em B2_QATU para corrigir saldo é grave porque:",
      "options": [
        "É lento",
        "O erro propaga: saldo descasado de SD3, custo incoerente, faturamento e contábil quebrados",
        "Exige licença",
        "Apaga o produto"
      ],
      "correct": 1
    },
    {
      "q": "Por que cuidado com movimento de data retroativa?",
      "options": [
        "Não há problema",
        "Movimento fora de ordem altera o custo médio do período (a média é móvel)",
        "Trava o sistema",
        "Apaga o histórico"
      ],
      "correct": 1
    },
    {
      "q": "A forma correta de ajustar saldo de estoque é:",
      "options": [
        "UPDATE em SB2",
        "Um movimento de ajuste via rotina/ExecAuto (MATA240)",
        "DELETE em SD3",
        "Editar no DBU"
      ],
      "correct": 1
    }
  ]
};
