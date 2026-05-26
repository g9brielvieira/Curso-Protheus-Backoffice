/* ================================================================
   QUIZ DATA — 8 módulos × 5 perguntas
   correct = índice da alternativa correta (0-indexed)
   ================================================================ */

const quizData = {

  /* ============ MÓDULO 1 — Fundamentos ============ */
  mod1: [
    {
      q: "Qual é a equação fundamental da contabilidade?",
      options: [
        "Receita = Despesa + Lucro",
        "Ativo = Passivo + Patrimônio Líquido",
        "Caixa + Estoque = Capital Social",
        "Débito = Crédito × Resultado"
      ],
      correct: 1
    },
    {
      q: "Uma duplicata a receber de cliente é classificada como:",
      options: [
        "Passivo",
        "Despesa",
        "Ativo",
        "Patrimônio Líquido"
      ],
      correct: 2
    },
    {
      q: "Em qual tabela do Protheus ficam armazenados os lançamentos contábeis (movimentos)?",
      options: [
        "CT1",
        "CT2",
        "CT3",
        "CT5"
      ],
      correct: 1
    },
    {
      q: "Pelo regime de competência, uma venda a prazo emitida em 31/01 com pagamento em 60 dias tem a receita reconhecida em:",
      options: [
        "Janeiro (mês da emissão)",
        "Março (mês do recebimento)",
        "Distribuída entre janeiro, fevereiro e março",
        "Dezembro (encerramento)"
      ],
      correct: 0
    },
    {
      q: "Qual destes itens NÃO é uma despesa?",
      options: [
        "Salários do mês",
        "Energia elétrica",
        "Aluguel pago",
        "Empréstimo bancário a pagar"
      ],
      correct: 3
    }
  ],

  /* ============ MÓDULO 2 — Débito e Crédito ============ */
  mod2: [
    {
      q: "Pelo método das partidas dobradas:",
      options: [
        "Cada lançamento tem apenas um valor",
        "A soma dos débitos sempre é igual à soma dos créditos",
        "Débito significa sempre entrada de dinheiro",
        "Apenas contas de ativo podem ser debitadas"
      ],
      correct: 1
    },
    {
      q: "Quais grupos aumentam seu saldo por DÉBITO?",
      options: [
        "Passivo e PL",
        "Receita e PL",
        "Ativo e Despesa",
        "Receita e Passivo"
      ],
      correct: 2
    },
    {
      q: "Empresa compra mercadoria à vista em dinheiro por R$ 1.000. O lançamento correto é:",
      options: [
        "D Caixa / C Estoque",
        "D Estoque / C Caixa",
        "D Receita / C Estoque",
        "D Fornecedor / C Estoque"
      ],
      correct: 1
    },
    {
      q: "No extrato bancário, o banco creditou R$ 5.000. Como a empresa contabiliza isso?",
      options: [
        "Crédito em Banco (porque o extrato diz crédito)",
        "Débito em Banco (porque o ativo aumentou)",
        "Não contabiliza, é informativo",
        "Débito em Caixa e crédito em Banco"
      ],
      correct: 1
    },
    {
      q: "Em uma única partida da CT2, qual destes pares de campos é mutuamente exclusivo (apenas um dos dois é preenchido)?",
      options: [
        "CT2_DATA e CT2_HIST",
        "CT2_DEBITO e CT2_CREDIT",
        "CT2_LOTE e CT2_DOC",
        "CT2_VALOR e CT2_LP"
      ],
      correct: 1
    }
  ],

  /* ============ MÓDULO 3 — Plano de Contas ============ */
  mod3: [
    {
      q: "Uma conta SINTÉTICA no Protheus:",
      options: [
        "Aceita lançamentos diretos via CT2",
        "É apenas totalizadora; soma o saldo das contas analíticas filhas",
        "Sempre tem natureza credora",
        "Não pode ter conta superior"
      ],
      correct: 1
    },
    {
      q: "Qual campo do CT1 indica se a conta é sintética ou analítica?",
      options: [
        "CT1_NORMAL",
        "CT1_CLASSE",
        "CT1_RES",
        "CT1_TPSALD"
      ],
      correct: 1
    },
    {
      q: "Para que serve a tabela CTT?",
      options: [
        "Armazena os lançamentos padrão",
        "Guarda os saldos por período",
        "Armazena os centros de custo",
        "Guarda os históricos padrão"
      ],
      correct: 2
    },
    {
      q: "Uma conta tem CT1_CCOBRG = 'S'. Isso significa que:",
      options: [
        "Ela é obrigatoriamente sintética",
        "É necessário informar centro de custo em todo lançamento que toque essa conta",
        "Ela é uma conta de resultado",
        "Ela aceita apenas valores positivos"
      ],
      correct: 1
    },
    {
      q: "A classe de valor (tabela CTH) serve para:",
      options: [
        "Definir a hierarquia do plano de contas",
        "Qualificar o valor — orçado, real, gerencial, fiscal — sem replicar a conta",
        "Indicar a natureza (devedora/credora) da conta",
        "Substituir o centro de custo"
      ],
      correct: 1
    }
  ],

  /* ============ MÓDULO 4 — Lançamentos e LPs ============ */
  mod4: [
    {
      q: "O par CT5 / CTK representa, respectivamente:",
      options: [
        "Lançamentos contábeis / Saldos",
        "Cabeçalho do LP / Partidas (linhas) do LP",
        "Plano de contas / Centro de custo",
        "Lote / Documento"
      ],
      correct: 1
    },
    {
      q: "Em uma fórmula de LP, o que faz POSICIONE(\"SED\",1,xFilial(\"SED\")+SF1->F1_NATUREZ,\"ED_CONTA\")?",
      options: [
        "Insere um novo registro em SED",
        "Posiciona em SED pela chave filial+natureza e retorna o valor de ED_CONTA",
        "Deleta o registro de SED",
        "Cria um índice temporário em SED"
      ],
      correct: 1
    },
    {
      q: "Contabilização ONLINE significa:",
      options: [
        "A operação grava primeiro e depois um job processa em lote",
        "A CT2 é gerada no mesmo instante da operação operacional, sob a mesma transação",
        "A contabilização vai para a nuvem TOTVS",
        "Só é executada após aprovação do contador"
      ],
      correct: 1
    },
    {
      q: "Para estornar um lançamento já gravado em CT2, o procedimento correto é:",
      options: [
        "Fazer DELETE direto na CT2 via SQL",
        "Editar o registro existente e zerar o valor",
        "Gerar partidas inversas via rotina de estorno (mantendo a auditoria)",
        "Deletar e regravar manualmente"
      ],
      correct: 2
    },
    {
      q: "Os campos CT2_LOTE, CT2_SBLOTE e CT2_DOC servem para:",
      options: [
        "Identificar o usuário que lançou",
        "Agrupar partidas que pertencem ao mesmo fato contábil e permitir estorno/reprocessamento",
        "Indicar a natureza devedora/credora",
        "Controlar a depreciação"
      ],
      correct: 1
    }
  ],

  /* ============ MÓDULO 5 — Integrações ============ */
  mod5: [
    {
      q: "Um registro em CT2 com CT2_LP = '550' e CT2_ORIGEM = 'FIN' tipicamente representa:",
      options: [
        "Emissão de NF de venda",
        "Pagamento de fornecedor (baixa de SE2)",
        "Cálculo de depreciação",
        "Encerramento do exercício"
      ],
      correct: 1
    },
    {
      q: "Qual rotina recontabiliza notas fiscais que estão sem lançamento contábil?",
      options: [
        "CTBA111",
        "MATA950",
        "ATFA050",
        "CTBR020"
      ],
      correct: 1
    },
    {
      q: "Saldo de fornecedores na CT3 não bate com soma de SE2. Causa MAIS provável:",
      options: [
        "Problema de versão do banco de dados",
        "Títulos sem contabilização, lançamentos manuais ou aglutinação configurada",
        "Erro de licença",
        "Falta de espaço em disco"
      ],
      correct: 1
    },
    {
      q: "O cálculo de depreciação mensal do Ativo Fixo (SIGAATF) gera tipicamente:",
      options: [
        "D Depreciação acumulada / C Despesa de depreciação",
        "D Despesa de depreciação / C Depreciação acumulada (retificadora de ativo)",
        "D Receita / C Imobilizado",
        "D Caixa / C Imobilizado"
      ],
      correct: 1
    },
    {
      q: "O parâmetro MV_AGLLP em ativação:",
      options: [
        "Trava o módulo contábil",
        "Aglutina partidas idênticas em uma só, reduzindo volume em CT2",
        "Exibe todos os LPs em tela",
        "Habilita a contabilização online"
      ],
      correct: 1
    }
  ],

  /* ============ MÓDULO 6 — Demonstrativos ============ */
  mod6: [
    {
      q: "O Livro Razão organiza os lançamentos:",
      options: [
        "Em ordem cronológica, todos os fatos misturados",
        "Por conta — cada conta com seu extrato de débitos, créditos e saldos",
        "Apenas por valor",
        "Em ordem alfabética por histórico"
      ],
      correct: 1
    },
    {
      q: "No Balanço Patrimonial, por que os dois lados sempre se igualam?",
      options: [
        "Por coincidência matemática",
        "Pela equação fundamental: Ativo = Passivo + PL — o sistema impede partidas que quebrem isso",
        "Porque o sistema arredonda automaticamente",
        "Porque todos os valores são iguais"
      ],
      correct: 1
    },
    {
      q: "Na DRE, o Lucro Bruto é calculado como:",
      options: [
        "Receita Bruta − Impostos",
        "Receita Líquida − CMV (Custo da Mercadoria Vendida)",
        "Lucro Operacional − IR",
        "Receita Bruta − Despesas operacionais"
      ],
      correct: 1
    },
    {
      q: "Saldo inicial de uma conta de Bancos: R$ 10.000. No mês: D 30.000, C 25.000. Saldo final?",
      options: [
        "R$ 5.000",
        "R$ 15.000",
        "R$ 35.000",
        "R$ 65.000"
      ],
      correct: 1
    },
    {
      q: "No Protheus, qual rotina padrão emite o Balancete de Verificação?",
      options: [
        "CTBR020",
        "CTBR030",
        "CTBR040",
        "CTBA111"
      ],
      correct: 0
    }
  ],

  /* ============ MÓDULO 7 — Encerramento ============ */
  mod7: [
    {
      q: "Na apuração anual de resultado, as contas de receita e despesa são:",
      options: [
        "Mantidas com seus saldos para o próximo ano",
        "Zeradas — saldos transferidos para Apuração do Resultado e depois para Lucros Acumulados",
        "Excluídas do plano de contas",
        "Substituídas por novas contas"
      ],
      correct: 1
    },
    {
      q: "Qual a função da rotina CTBA111?",
      options: [
        "Apurar o resultado do exercício",
        "Recalcular os saldos da CT3 a partir dos lançamentos da CT2",
        "Gerar o SPED ECD",
        "Emitir o Diário Geral"
      ],
      correct: 1
    },
    {
      q: "Após o envio do SPED ECD, fazer DELETE direto em CT2 via SQL é:",
      options: [
        "Aceitável se feito por usuário admin",
        "Inadequado: quebra a rastreabilidade e gera inconsistência com a Receita; o correto é estornar via rotina",
        "Recomendado para corrigir erros",
        "Indiferente — o SPED já foi entregue"
      ],
      correct: 1
    },
    {
      q: "Após a apuração, sobrou saldo numa conta de despesa. Causa mais provável:",
      options: [
        "Erro no banco de dados",
        "A conta não está marcada como conta de resultado (CT1_RES ≠ 'S') ou está fora da configuração de apuração",
        "O Protheus precisou de licença extra",
        "O usuário não tem permissão"
      ],
      correct: 1
    },
    {
      q: "Apuração: Receitas 800.000, Despesas+Custos 620.000. Qual o resultado a transferir para Lucros Acumulados?",
      options: [
        "Lucro de R$ 180.000",
        "Prejuízo de R$ 180.000",
        "Lucro de R$ 1.420.000",
        "Nenhum — apuração não transfere para PL"
      ],
      correct: 0
    }
  ],

  /* ============ MÓDULO 8 — Customização AdvPL ============ */
  mod8: [
    {
      q: "Qual ponto de entrada é executado ANTES da gravação de uma partida contábil, permitindo alterar débito/crédito em tempo de execução?",
      options: [
        "CT100TOK",
        "CT100GRV",
        "CTBR040",
        "MATA950"
      ],
      correct: 1
    },
    {
      q: "Em uma rotina custom, qual função você chama para gerar contabilização a partir de um LP?",
      options: [
        "MATA460()",
        "CTBContabiliza()",
        "ExecAuto()",
        "CT2->RecLock()"
      ],
      correct: 1
    },
    {
      q: "Um colega escreveu um PE que faz UPDATE direto em CT3 para 'corrigir saldo'. Isso é problemático porque:",
      options: [
        "É lento",
        "Quebra rastreabilidade, gera inconsistência com SPED e o próximo CTBA111 reverte a alteração",
        "Não funciona no Oracle",
        "Exige licença extra"
      ],
      correct: 1
    },
    {
      q: "Ao alterar a conta de débito num CT100GRV, qual cuidado MAIS importante o dev deve ter?",
      options: [
        "Logar em ConOut",
        "Manter a balança (D = C), validar que a nova conta é analítica e respeitar obrigatoriedades (CC, item, classe)",
        "Trocar também o histórico",
        "Reiniciar o serviço"
      ],
      correct: 1
    },
    {
      q: "Boa prática para LPs customizados:",
      options: [
        "Usar códigos sobrepondo o range padrão para garantir prioridade",
        "Manter um range próprio (ex: a partir de 900) para evitar colisão com LPs padrão em upgrades",
        "Não documentar, para evitar manutenção",
        "Sempre desabilitar o LP padrão antes"
      ],
      correct: 1
    }
  ]
};
