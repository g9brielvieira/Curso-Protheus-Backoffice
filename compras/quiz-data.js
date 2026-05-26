/* Quiz data — gerado automaticamente */
const quizData = {
  "mod1": [
    {
      "q": "Qual a ordem correta do ciclo de compras?",
      "options": [
        "Pedido → Cotação → Solicitação → Recebimento",
        "Solicitação → Cotação → Pedido → Recebimento",
        "Cotação → Pedido → Solicitação → Recebimento",
        "Recebimento → Pedido → Cotação → Solicitação"
      ],
      "correct": 1
    },
    {
      "q": "A tabela SC1 armazena:",
      "options": [
        "Pedidos de compra",
        "Solicitações de compra",
        "Cotações",
        "Notas de entrada"
      ],
      "correct": 1
    },
    {
      "q": "O 'ponto de pedido' gera demanda quando:",
      "options": [
        "O fornecedor avisa",
        "O estoque cai abaixo do mínimo configurado",
        "O mês fecha",
        "O pedido é aprovado"
      ],
      "correct": 1
    },
    {
      "q": "O 'saldo do pedido' controla:",
      "options": [
        "O valor pago ao fornecedor",
        "Quanto já foi recebido vs quanto falta receber do pedido",
        "O preço da cotação",
        "O estoque total"
      ],
      "correct": 1
    },
    {
      "q": "Qual tabela guarda o cadastro de fornecedores?",
      "options": [
        "SB1",
        "SA2",
        "SC7",
        "SF1"
      ],
      "correct": 1
    }
  ],
  "mod2": [
    {
      "q": "Cada linha da SC1 representa:",
      "options": [
        "Um fornecedor",
        "Um item solicitado",
        "Um pedido completo",
        "Uma nota fiscal"
      ],
      "correct": 1
    },
    {
      "q": "O campo C1_QUJE indica:",
      "options": [
        "A quantidade solicitada",
        "A quantidade já atendida (que virou pedido)",
        "O preço unitário",
        "O centro de custo"
      ],
      "correct": 1
    },
    {
      "q": "As 'alçadas de aprovação' servem para:",
      "options": [
        "Calcular impostos",
        "Definir quem pode aprovar conforme valor/critério",
        "Gerar a nota fiscal",
        "Atualizar o estoque"
      ],
      "correct": 1
    },
    {
      "q": "Uma solicitação aprovada pode virar:",
      "options": [
        "Apenas cotação",
        "Cotação ou diretamente um pedido",
        "Apenas nota fiscal",
        "Apenas título financeiro"
      ],
      "correct": 1
    },
    {
      "q": "Solicitações de serviço diferem das de produto porque:",
      "options": [
        "Não existem",
        "Não afetam estoque e têm tratamento fiscal próprio (ISS)",
        "São sempre maiores",
        "Não precisam aprovação"
      ],
      "correct": 1
    }
  ],
  "mod3": [
    {
      "q": "A tabela SC8 armazena:",
      "options": [
        "Pedidos de compra",
        "Cotações (propostas de fornecedores)",
        "Solicitações",
        "Notas de entrada"
      ],
      "correct": 1
    },
    {
      "q": "O 'quadro comparativo' serve para:",
      "options": [
        "Calcular impostos",
        "Comparar propostas de fornecedores lado a lado",
        "Atualizar o estoque",
        "Gerar o título financeiro"
      ],
      "correct": 1
    },
    {
      "q": "A escolha do vencedor da cotação considera:",
      "options": [
        "Apenas o menor preço",
        "Preço, prazo, condição de pagamento, qualidade e histórico",
        "Apenas o prazo de entrega",
        "Apenas a condição de pagamento"
      ],
      "correct": 1
    },
    {
      "q": "Após escolher o vencedor, a cotação gera:",
      "options": [
        "Uma nova solicitação",
        "Um pedido de compra (SC7)",
        "Uma nota fiscal",
        "Um título a receber"
      ],
      "correct": 1
    },
    {
      "q": "Quando costuma-se pular a cotação?",
      "options": [
        "Sempre",
        "Itens recorrentes com fornecedor homologado ou compras urgentes de baixo valor",
        "Nunca",
        "Apenas para serviços"
      ],
      "correct": 1
    }
  ],
  "mod4": [
    {
      "q": "O saldo a receber de um pedido é calculado como:",
      "options": [
        "C7_QUANT + C7_QUJE",
        "C7_QUANT − C7_QUJE",
        "C7_PRECO × C7_QUANT",
        "C7_TOTAL − C7_PRECO"
      ],
      "correct": 1
    },
    {
      "q": "O campo C7_QUJE representa:",
      "options": [
        "A quantidade pedida",
        "A quantidade já recebida",
        "O preço unitário",
        "A data de entrega"
      ],
      "correct": 1
    },
    {
      "q": "Encerrar o resíduo de um pedido significa:",
      "options": [
        "Cancelar tudo",
        "Eliminar o saldo não entregue, mantendo o que foi recebido",
        "Deletar o pedido",
        "Dobrar a quantidade"
      ],
      "correct": 1
    },
    {
      "q": "Pedidos aprovados são registrados em qual tabela de liberação?",
      "options": [
        "SC1",
        "SC9",
        "SC8",
        "SA2"
      ],
      "correct": 1
    },
    {
      "q": "Um pedido com entregas programadas:",
      "options": [
        "Não existe no Protheus",
        "Pode ser entregue em partes ao longo do tempo, afetando fluxo e estoque",
        "É sempre entregue de uma vez",
        "Não tem saldo"
      ],
      "correct": 1
    }
  ],
  "mod5": [
    {
      "q": "As duas dimensões do recebimento são:",
      "options": [
        "Manual e automática",
        "Físico e fiscal",
        "Pequeno e grande",
        "Interno e externo"
      ],
      "correct": 1
    },
    {
      "q": "Ao confirmar a NF de entrada referenciando o pedido, o campo C7_QUJE:",
      "options": [
        "É zerado",
        "É atualizado com a quantidade recebida",
        "É deletado",
        "Não muda"
      ],
      "correct": 1
    },
    {
      "q": "Por que a entrada de NF é crítica para o custo do produto?",
      "options": [
        "Não é crítica",
        "Ela recalcula o custo médio, que é a base do CMV",
        "Ela só afeta o financeiro",
        "Ela apaga o estoque"
      ],
      "correct": 1
    },
    {
      "q": "A NF de entrada gera, no financeiro:",
      "options": [
        "Um título a receber (SE1)",
        "Um título a pagar (SE2) ao fornecedor",
        "Um movimento de estoque apenas",
        "Nada"
      ],
      "correct": 1
    },
    {
      "q": "A TES (Tipo de Entrada e Saída) define:",
      "options": [
        "A cor da nota",
        "Se gera crédito de imposto, atualiza estoque, gera financeiro, qual CFOP",
        "O nome do fornecedor",
        "A data de entrega"
      ],
      "correct": 1
    }
  ],
  "mod6": [
    {
      "q": "O campo A2_CONTA no cadastro de fornecedor serve para:",
      "options": [
        "Definir o limite de crédito",
        "Fornecer a conta contábil usada na contabilização",
        "Calcular o frete",
        "Definir a cor do cadastro"
      ],
      "correct": 1
    },
    {
      "q": "Por que A2_EST (UF do fornecedor) é crítico?",
      "options": [
        "Não é crítico",
        "Determina o cálculo do ICMS (interno vs interestadual)",
        "Define o nome",
        "Controla o estoque"
      ],
      "correct": 1
    },
    {
      "q": "O campo B1_PE no cadastro de produto representa:",
      "options": [
        "O preço",
        "O ponto de pedido (dispara solicitação automática)",
        "O peso",
        "O fornecedor"
      ],
      "correct": 1
    },
    {
      "q": "A tabela SX5 é:",
      "options": [
        "O cadastro de produtos",
        "A 'tabela de tabelas' com listas genéricas (tipos, motivos, classificações)",
        "O movimento de estoque",
        "O plano de contas"
      ],
      "correct": 1
    },
    {
      "q": "A condição de pagamento (SE4) determina:",
      "options": [
        "O custo do produto",
        "Como o pagamento é parcelado e os vencimentos dos títulos",
        "O armazém",
        "A natureza fiscal"
      ],
      "correct": 1
    }
  ],
  "mod7": [
    {
      "q": "A integração compras → estoque, no recebimento:",
      "options": [
        "Não existe",
        "Cria movimento (SD3), atualiza saldo (SB2) e recalcula custo médio",
        "Apenas gera título",
        "Apenas contabiliza"
      ],
      "correct": 1
    },
    {
      "q": "A NF de entrada gera, no financeiro:",
      "options": [
        "Título a receber",
        "Título a pagar (SE2) ao fornecedor + retenções",
        "Movimento bancário direto",
        "Nada"
      ],
      "correct": 1
    },
    {
      "q": "Qual LP padrão contabiliza a duplicata a pagar de uma compra?",
      "options": [
        "501",
        "504",
        "540",
        "580"
      ],
      "correct": 1
    },
    {
      "q": "A compra de imobilizado gera, além do título e contábil:",
      "options": [
        "Nada extra",
        "O cadastro do bem no Ativo Fixo (SIGAATF) para depreciação",
        "Um pedido de venda",
        "Uma cotação"
      ],
      "correct": 1
    },
    {
      "q": "O que comanda se a entrada gera crédito de imposto e atualiza estoque?",
      "options": [
        "O fornecedor",
        "A TES e o CFOP",
        "O preço",
        "A data"
      ],
      "correct": 1
    }
  ],
  "mod8": [
    {
      "q": "Para gerar um pedido de compra programaticamente, usa-se ExecAuto de:",
      "options": [
        "FINA050",
        "MATA120",
        "CTBA200",
        "MATA460"
      ],
      "correct": 1
    },
    {
      "q": "GetSx8Num / ConfirmSx8 / RollBackSx8 servem para:",
      "options": [
        "Calcular impostos",
        "Controlar o numerador automático de documentos",
        "Atualizar estoque",
        "Gerar relatórios"
      ],
      "correct": 1
    },
    {
      "q": "Fazer UPDATE direto em C7_QUJE para 'corrigir saldo' é perigoso porque:",
      "options": [
        "É lento",
        "Dessincroniza com estoque, NF e custo; estornos futuros ficam inconsistentes",
        "Exige licença",
        "Apaga o fornecedor"
      ],
      "correct": 1
    },
    {
      "q": "Ao alterar o preço de entrada via PE, você afeta principalmente:",
      "options": [
        "Só a tela",
        "O custo médio de todo o estoque do item",
        "O nome do produto",
        "A data do pedido"
      ],
      "correct": 1
    },
    {
      "q": "A forma correta de gerar documentos de compra mantendo as integrações é:",
      "options": [
        "INSERT direto via SQL",
        "ExecAuto das rotinas MATA110/120/140",
        "Editar tabelas no DBU",
        "Copiar de outro pedido via SQL"
      ],
      "correct": 1
    }
  ]
};
