/* Quiz data — gerado automaticamente */
const quizData = {
  "mod1": [
    {
      "q": "A ordem correta do ciclo de vendas é:",
      "options": [
        "Nota → Pedido → Liberação → Recebimento",
        "Pedido → Liberação → Nota Fiscal → Recebimento",
        "Liberação → Pedido → Nota → Recebimento",
        "Recebimento → Nota → Pedido → Liberação"
      ],
      "correct": 1
    },
    {
      "q": "A tabela SC5 armazena:",
      "options": [
        "Itens do pedido",
        "O cabeçalho do pedido de venda",
        "A nota fiscal",
        "Os clientes"
      ],
      "correct": 1
    },
    {
      "q": "A diferença entre pedido e nota fiscal é:",
      "options": [
        "Não há diferença",
        "Pedido é intenção comercial alterável; nota é documento fiscal imutável",
        "Pedido é mais caro",
        "Nota não tem itens"
      ],
      "correct": 1
    },
    {
      "q": "Uma NF-e autorizada pela SEFAZ:",
      "options": [
        "Pode ser deletada via SQL",
        "Não pode ser deletada; cancela-se com regras ou emite-se devolução",
        "Some sozinha",
        "Não tem valor legal"
      ],
      "correct": 1
    },
    {
      "q": "Qual tabela guarda o cadastro de clientes?",
      "options": [
        "SB1",
        "SA1",
        "SC5",
        "SF2"
      ],
      "correct": 1
    }
  ],
  "mod2": [
    {
      "q": "A relação entre SC5 e SC6 é:",
      "options": [
        "SC5 são itens, SC6 é cabeçalho",
        "SC5 é cabeçalho do pedido, SC6 são os itens",
        "São tabelas idênticas",
        "SC6 é a nota fiscal"
      ],
      "correct": 1
    },
    {
      "q": "O campo C6_TES define:",
      "options": [
        "O preço",
        "O comportamento fiscal do item (impostos, CFOP, estoque, financeiro)",
        "O cliente",
        "O vendedor"
      ],
      "correct": 1
    },
    {
      "q": "O campo C6_QTDEMP representa:",
      "options": [
        "Quantidade faturada",
        "Quantidade empenhada (reservada no estoque)",
        "O preço",
        "A TES"
      ],
      "correct": 1
    },
    {
      "q": "O C5_TIPO 'Devolução' indica:",
      "options": [
        "Venda comum",
        "Operação em que o cliente devolve mercadoria",
        "Transferência interna",
        "Compra"
      ],
      "correct": 1
    },
    {
      "q": "O preço de venda de um item normalmente vem de:",
      "options": [
        "Digitação obrigatória",
        "Uma tabela de preços amarrada ao pedido",
        "O custo médio",
        "O fornecedor"
      ],
      "correct": 1
    }
  ],
  "mod3": [
    {
      "q": "As duas liberações antes de faturar são:",
      "options": [
        "Fiscal e contábil",
        "Crédito e estoque",
        "Manual e automática",
        "Interna e externa"
      ],
      "correct": 1
    },
    {
      "q": "O crédito disponível do cliente é calculado como:",
      "options": [
        "Limite + títulos",
        "Limite − títulos em aberto − pedidos pendentes",
        "Apenas o limite",
        "Títulos em aberto"
      ],
      "correct": 1
    },
    {
      "q": "Empenhar estoque significa:",
      "options": [
        "Vender o produto",
        "Reservar a quantidade para o pedido, impedindo que seja prometida a outro",
        "Comprar mais",
        "Deletar o saldo"
      ],
      "correct": 1
    },
    {
      "q": "'Tenho o produto mas não consigo faturar' geralmente significa:",
      "options": [
        "Erro de licença",
        "O saldo disponível (físico − empenhado) é menor que o necessário",
        "Falta de internet",
        "Produto cancelado"
      ],
      "correct": 1
    },
    {
      "q": "Saldo disponível = ?",
      "options": [
        "Saldo físico + empenhado",
        "Saldo físico − empenhado − outras reservas",
        "Apenas o empenhado",
        "O dobro do físico"
      ],
      "correct": 1
    }
  ],
  "mod4": [
    {
      "q": "A relação entre SF2 e SD2 é:",
      "options": [
        "SF2 são itens, SD2 é cabeçalho",
        "SF2 é cabeçalho da nota, SD2 são os itens",
        "São o pedido de venda",
        "SD2 é a tabela de clientes"
      ],
      "correct": 1
    },
    {
      "q": "Ao emitir a nota, o que acontece com o estoque?",
      "options": [
        "Aumenta",
        "É baixado (saída), com apuração do CMV",
        "Não muda",
        "É empenhado"
      ],
      "correct": 1
    },
    {
      "q": "O CMV (D2_CUSTO1) representa:",
      "options": [
        "O preço de venda",
        "O custo da mercadoria vendida (custo do que saiu)",
        "O ICMS",
        "O lucro"
      ],
      "correct": 1
    },
    {
      "q": "A numeração da nota fiscal:",
      "options": [
        "Pode ser alterada livremente via SQL",
        "É sequencial por série e nunca deve ter furos/duplicidade",
        "Não importa",
        "É aleatória"
      ],
      "correct": 1
    },
    {
      "q": "Ao faturar, o campo C6_QTDENT do pedido:",
      "options": [
        "É zerado",
        "Recebe a quantidade faturada",
        "É deletado",
        "Vira o preço"
      ],
      "correct": 1
    }
  ],
  "mod5": [
    {
      "q": "A TES (SF4) define:",
      "options": [
        "O preço de venda",
        "O comportamento fiscal e operacional: impostos, CFOP, estoque, financeiro",
        "O nome do cliente",
        "O vendedor"
      ],
      "correct": 1
    },
    {
      "q": "O CFOP serve para:",
      "options": [
        "Calcular o preço",
        "Classificar a natureza fiscal da operação (interna, interestadual, devolução...)",
        "Definir o estoque",
        "Gerar o boleto"
      ],
      "correct": 1
    },
    {
      "q": "No CFOP, o primeiro dígito '6' indica:",
      "options": [
        "Operação interna",
        "Operação interestadual (saída para outro estado)",
        "Operação de entrada",
        "Exportação"
      ],
      "correct": 1
    },
    {
      "q": "ICMS-ST (substituição tributária) significa:",
      "options": [
        "Não pagar ICMS",
        "Recolher antecipadamente o ICMS de toda a cadeia, sobre preço presumido (MVA)",
        "Um desconto",
        "Imposto municipal"
      ],
      "correct": 1
    },
    {
      "q": "DIFAL aparece tipicamente em:",
      "options": [
        "Venda interna a empresa",
        "Venda interestadual a consumidor final",
        "Compra de matéria-prima",
        "Folha de pagamento"
      ],
      "correct": 1
    }
  ],
  "mod6": [
    {
      "q": "Para a NF-e ter validade, ela precisa:",
      "options": [
        "Apenas ser impressa",
        "Ser autorizada pela SEFAZ (protocolo)",
        "Ser salva no banco",
        "Ser assinada pelo cliente"
      ],
      "correct": 1
    },
    {
      "q": "Cancelar uma NF-e autorizada significa:",
      "options": [
        "DELETE no banco",
        "Enviar um evento de cancelamento à SEFAZ e reverter os efeitos no sistema",
        "Apagar o XML",
        "Imprimir de novo"
      ],
      "correct": 1
    },
    {
      "q": "A Carta de Correção (CC-e) PODE corrigir:",
      "options": [
        "O valor do ICMS",
        "Dados que não afetam valor/imposto/destinatário",
        "O destinatário",
        "O valor total"
      ],
      "correct": 1
    },
    {
      "q": "O SPED Fiscal (EFD) é:",
      "options": [
        "Um relatório interno",
        "A obrigação mensal com notas de entrada/saída e apuração de impostos",
        "Um tipo de pedido",
        "Uma TES"
      ],
      "correct": 1
    },
    {
      "q": "Uma nota 'denegada' pela SEFAZ indica:",
      "options": [
        "Erro simples de XML",
        "Problema fiscal/cadastral grave (ex: destinatário irregular)",
        "Que foi autorizada",
        "Que foi cancelada"
      ],
      "correct": 1
    }
  ],
  "mod7": [
    {
      "q": "Ao emitir a nota, o estoque:",
      "options": [
        "Aumenta",
        "É baixado (saída) e apura-se o CMV",
        "Não muda",
        "É empenhado"
      ],
      "correct": 1
    },
    {
      "q": "A nota a prazo gera, no financeiro:",
      "options": [
        "Título a pagar (SE2)",
        "Título a receber (SE1)",
        "Movimento bancário direto",
        "Nada"
      ],
      "correct": 1
    },
    {
      "q": "Qual LP padrão contabiliza a venda de mercadoria?",
      "options": [
        "501",
        "580",
        "540",
        "550"
      ],
      "correct": 1
    },
    {
      "q": "Receita e CMV são reconhecidos juntos porque:",
      "options": [
        "Coincidência",
        "Princípio da competência: a despesa acompanha a receita que ela gerou",
        "O sistema obriga sem motivo",
        "São o mesmo valor"
      ],
      "correct": 1
    },
    {
      "q": "Numa devolução de cliente:",
      "options": [
        "Nada muda",
        "Estoque volta a entrar, título é estornado/abatido e a contabilização é revertida",
        "Gera-se nova venda",
        "Aumenta o CMV"
      ],
      "correct": 1
    }
  ],
  "mod8": [
    {
      "q": "Para gerar um pedido de venda programaticamente, usa-se ExecAuto de:",
      "options": [
        "MATA460",
        "MATA410",
        "FINA050",
        "CTBA200"
      ],
      "correct": 1
    },
    {
      "q": "Para emitir a nota fiscal via ExecAuto, usa-se:",
      "options": [
        "MATA410",
        "MATA460",
        "MATA120",
        "FINA040"
      ],
      "correct": 1
    },
    {
      "q": "Fazer UPDATE em F2_VALICM de uma nota autorizada é grave porque:",
      "options": [
        "É lento",
        "Cria divergência entre sistema, documento fiscal e SPED/SEFAZ",
        "Exige licença",
        "Apaga o cliente"
      ],
      "correct": 1
    },
    {
      "q": "Ao customizar o XML da NF-e, o cuidado essencial é:",
      "options": [
        "Usar qualquer campo",
        "Respeitar o leiaute rígido da SEFAZ — campo fora do padrão causa rejeição",
        "Mudar a cor",
        "Ignorar a validação"
      ],
      "correct": 1
    },
    {
      "q": "A forma correta de gerar documentos de faturamento mantendo integrações é:",
      "options": [
        "INSERT direto via SQL",
        "ExecAuto (MATA410/MATA460)",
        "Editar no DBU",
        "Copiar via SQL de outra nota"
      ],
      "correct": 1
    }
  ]
};
