-- Catálogo inicial do AgroCapacita: trilha do nível iniciante ao avançado.
-- A migração pode ser aplicada mais de uma vez sem duplicar cursos ou aulas.

with course_seed (title, description, category, created_at) as (
  values
    (
      'Tecnologia no Agro: primeiros passos',
      'Entenda a Agricultura 4.0, as tecnologias que estão transformando o campo e como escolher soluções com benefício econômico e operacional.',
      'Iniciante',
      timestamp '2026-01-01 00:00:00'
    ),
    (
      'Informática básica para o agronegócio',
      'Desenvolva habilidades essenciais para usar computador, celular, internet, arquivos e planilhas com segurança no cotidiano rural.',
      'Iniciante',
      timestamp '2026-01-01 00:01:00'
    ),
    (
      'GPS agrícola e georreferenciamento',
      'Aprenda os fundamentos de coordenadas, posicionamento, mapas e uso do GPS em máquinas, propriedades e atividades agrícolas.',
      'Iniciante',
      timestamp '2026-01-01 00:02:00'
    ),
    (
      'Introdução aos drones agrícolas',
      'Conheça os tipos de drones, requisitos de segurança, regulamentação básica e as principais aplicações no agronegócio.',
      'Iniciante',
      timestamp '2026-01-01 00:03:00'
    ),
    (
      'Agricultura de precisão',
      'Use dados espaciais para identificar diferenças dentro da área, planejar intervenções localizadas e aumentar eficiência produtiva.',
      'Intermediário',
      timestamp '2026-01-01 00:04:00'
    ),
    (
      'Sensores, IoT e monitoramento do campo',
      'Aprenda como sensores, conectividade e plataformas de monitoramento transformam leituras do solo, clima e equipamentos em decisões.',
      'Intermediário',
      timestamp '2026-01-01 00:05:00'
    ),
    (
      'Drones: mapeamento e análise',
      'Planeje voos, capture imagens, gere mapas e interprete índices como o NDVI para acompanhar a saúde das culturas.',
      'Intermediário',
      timestamp '2026-01-01 00:06:00'
    ),
    (
      'Planilhas e dados para o agro',
      'Organize custos, produtividade, estoque e atividades agrícolas em planilhas claras, confiáveis e úteis para a tomada de decisão.',
      'Intermediário',
      timestamp '2026-01-01 00:07:00'
    ),
    (
      'Análise de dados agrícolas',
      'Transforme dados de campo em indicadores, gráficos e interpretações que apoiem decisões sobre produtividade, custos e riscos.',
      'Avançado',
      timestamp '2026-01-01 00:08:00'
    ),
    (
      'SIG aplicado ao agronegócio',
      'Use Sistemas de Informação Geográfica para organizar camadas, analisar áreas, planejar manejo e gerar mapas profissionais.',
      'Avançado',
      timestamp '2026-01-01 00:09:00'
    ),
    (
      'Automação e máquinas inteligentes',
      'Compreenda piloto automático, controle de aplicação, telemetria e integração entre máquinas, sensores e sistemas agrícolas.',
      'Avançado',
      timestamp '2026-01-01 00:10:00'
    ),
    (
      'Gestão digital da propriedade rural',
      'Integre dados produtivos, financeiros e operacionais em uma rotina de gestão baseada em indicadores e planejamento.',
      'Avançado',
      timestamp '2026-01-01 00:11:00'
    )
)
insert into public.courses (title, description, category, published, created_at)
select title, description, category, true, created_at
from course_seed s
where not exists (
  select 1
  from public.courses c
  where c.title = s.title
);

with lesson_seed (course_title, title, description, video_url, position) as (
  values
    (
      'Tecnologia no Agro: primeiros passos',
      'Material completo: Agricultura 4.0 e transformação do campo',
      $$OBJETIVO
Conhecer o que é Agricultura 4.0 e reconhecer tecnologias que podem gerar valor na propriedade.

CONCEITOS FUNDAMENTAIS
A Agricultura 4.0 combina sensores, conectividade, automação, geolocalização e análise de dados. A tecnologia não deve ser adotada apenas porque é nova: ela precisa resolver um problema concreto, como reduzir desperdício, melhorar o monitoramento ou aumentar a previsibilidade da produção.

COMO COMEÇAR
Liste os principais desafios da propriedade, registre custos e resultados atuais e defina uma meta mensurável. Depois, avalie quais dados já existem e quais equipamentos ou serviços são necessários. Comece por uma solução simples, com treinamento da equipe e acompanhamento dos resultados.

APLICAÇÃO PRÁTICA
Um produtor pode iniciar com monitoramento climático, controle de estoque ou mapas de produtividade. Em cada caso, registre a situação antes da adoção, implemente em uma área piloto e compare o resultado com o método anterior.

CUIDADOS
Considere cobertura de internet, compatibilidade entre sistemas, suporte técnico, segurança das informações e custo total. Evite comprar equipamentos isolados sem planejar como os dados serão armazenados e utilizados.

PRÓXIMO PASSO
Escolha uma dor real da propriedade, defina uma meta em 30 ou 90 dias e selecione uma tecnologia de baixo risco para testar.$$
      ,
      'https://www.youtube.com/watch?v=tg_9mOmzbXY',
      0
    ),
    (
      'Informática básica para o agronegócio',
      'Material completo: informática essencial para o produtor',
      $$OBJETIVO
Usar computador e celular com segurança, organizar arquivos e realizar tarefas básicas com planilhas.

CONCEITOS FUNDAMENTAIS
Um arquivo é um registro digital que pode ser uma planilha, documento, imagem ou vídeo. Pastas organizam esses arquivos por assunto, período ou atividade. A nuvem permite acessar documentos em vários dispositivos, desde que haja internet e uma conta protegida.

ROTINA DIGITAL
Crie pastas por ano e categoria, use nomes claros e faça cópias de segurança. Evite salvar documentos importantes apenas em um aparelho. Utilize senhas longas, autenticação em dois fatores e cuidado com links recebidos por mensagens.

PLANILHAS
Uma planilha pode registrar compras, aplicações, produção, estoque e custos. Separe colunas por variável, use uma linha por registro e mantenha o padrão de datas e unidades. Fórmulas simples podem somar valores, calcular médias e comparar períodos.

APLICAÇÃO PRÁTICA
Monte uma planilha de custos com data, atividade, produto, quantidade, unidade e valor. Depois, crie uma tabela resumo e um gráfico simples. Antes de compartilhar, revise nomes, fórmulas e informações sensíveis.

CUIDADOS
Não abra arquivos suspeitos, não reutilize senhas e confirme a origem de mensagens. Mantenha o sistema atualizado e realize cópias periódicas em outro local.

PRÓXIMO PASSO
Organize uma pasta de documentos da propriedade e registre uma rotina semanal em uma planilha simples.$$
      ,
      'https://www.youtube.com/watch?v=FeeUs4zSq14',
      0
    ),
    (
      'GPS agrícola e georreferenciamento',
      'Material completo: coordenadas, posicionamento e mapas',
      $$OBJETIVO
Compreender como o GPS informa posição e como essa informação é usada no manejo agrícola.

CONCEITOS FUNDAMENTAIS
O GPS calcula a posição por sinais recebidos de satélites. Latitude e longitude representam coordenadas; a precisão depende do receptor, da correção aplicada e das condições do ambiente. Sistemas de coordenadas e datums precisam ser consistentes para que mapas não fiquem deslocados.

COMPONENTES
Um conjunto pode incluir antena, receptor, tela, correções via sinal ou estação e integração com máquina. A precisão necessária varia conforme a atividade: navegação geral exige menos precisão que a aplicação em linhas paralelas ou o controle automático.

APLICAÇÃO PRÁTICA
Antes de trabalhar, confirme o sistema de coordenadas, faça a calibração do receptor e teste o posicionamento em um ponto conhecido. Para delimitar uma área, percorra o contorno com equipamento adequado e revise a qualidade do sinal.

INTERPRETAÇÃO
Um mapa pode mostrar limites, obstáculos, talhões, culturas ou pontos de coleta. Sempre confira a unidade, o sistema de coordenadas e a escala. Compare o mapa com referências conhecidas no campo.

CUIDADOS
Evite usar dados de fontes diferentes sem verificar o sistema de referência. Proteja antenas e cabos, mantenha o software atualizado e documente os procedimentos de calibração.

PRÓXIMO PASSO
Colete um ponto de referência, registre suas coordenadas e confira se o equipamento apresenta a mesma posição em uma nova leitura.$$
      ,
      'https://www.youtube.com/watch?v=cE_rjUSZ2OQ',
      0
    ),
    (
      'Introdução aos drones agrícolas',
      'Material completo: drones, segurança e aplicações',
      $$OBJETIVO
Conhecer tipos de drones agrícolas, requisitos operacionais e usos seguros no campo.

CONCEITOS FUNDAMENTAIS
Drones podem realizar imagens aéreas, mapeamento, pulverização e monitoramento. Um equipamento para fotografar não é necessariamente adequado para aplicação. A escolha depende da carga, autonomia, cobertura, precisão e suporte disponível.

PLANEJAMENTO
Antes do voo, avalie vento, chuva, obstáculos, pessoas próximas, área autorizada e condição da bateria. Prepare plano de voo, pontos de decolagem e pouso e uma rotina de emergência.

REGULAMENTAÇÃO E SEGURANÇA
Consulte as regras atuais da autoridade aeronáutica e do órgão responsável pelas aplicações. Respeite limites de altitude, distância de pessoas e áreas sensíveis. Use equipamentos de proteção e mantenha documentação do operador e da aeronave.

APLICAÇÃO PRÁTICA
Para mapeamento, defina altura, sobreposição, resolução e horário. Para pulverização, confirme produto, dose, faixa de aplicação, deriva e condição do vento. Faça testes em área pequena e registre resultados.

CUIDADOS
Não voe sem verificar o ambiente, não exceda a capacidade de carga e não improvise reparos. Mantenha o firmware atualizado e guarde registros de manutenção e voos.

PRÓXIMO PASSO
Elabore um checklist de pré-vôo e avalie uma aplicação piloto com profissional habilitado.$$
      ,
      'https://www.youtube.com/watch?v=iDAzVf3Gw3M',
      0
    ),
    (
      'Agricultura de precisão',
      'Material completo: manejo localizado e variabilidade espacial',
      $$OBJETIVO
Identificar diferenças dentro da área e aplicar recursos de acordo com a necessidade local.

CONCEITOS FUNDAMENTAIS
A agricultura de precisão parte da ideia de que uma área não é uniforme. Solo, relevo, plantas, produtividade e condições climáticas podem variar. O objetivo é medir essa variabilidade e tomar decisões específicas por região.

DADOS NECESSÁRIOS
Mapas de produtividade, análise de solo, imagens, elevação, registros de aplicações e histórico da safra ajudam a explicar diferenças. Dados precisam estar georreferenciados e ser comparáveis no tempo.

ZONAS DE MANEJO
Zonas são regiões com comportamento semelhante. Para criar zonas, combine dados relevantes, valide com observações no campo e evite usar um único indicador como conclusão. O mapa deve ser interpretado por alguém que conhece a propriedade.

APLICAÇÃO PRÁTICA
Uma aplicação em taxa variável pode ajustar sementes ou fertilizantes conforme a zona. Antes de executar, valide limites, confirme a calibração do equipamento e faça um teste com pequena área.

AVALIAÇÃO
Compare o resultado com uma área de referência e registre custos, produtividade e qualidade. A precisão não significa usar menos produto em todos os pontos; significa usar a quantidade adequada.

CUIDADOS
Não confunda correlação com causa. Evite mapas excessivamente detalhados sem dados suficientes e revise a qualidade das informações antes de automatizar decisões.

PRÓXIMO PASSO
Selecione uma área, reúna dois ou três tipos de dados e desenhe uma hipótese de manejo localizada.$$
      ,
      'https://www.youtube.com/watch?v=EAUsHk8HL-M',
      0
    ),
    (
      'Sensores, IoT e monitoramento do campo',
      'Material completo: sensores, conectividade e dados em tempo real',
      $$OBJETIVO
Entender como sensores e IoT coletam dados do campo e como usar essas informações.

CONCEITOS FUNDAMENTAIS
IoT significa dispositivos conectados que enviam dados para uma plataforma. Sensores podem medir temperatura, umidade, chuva, nível de água, pressão, movimento e estado de equipamentos.

ARQUITETURA
O sistema inclui sensor, energia, comunicação, gateway ou roteador, plataforma e usuário. A cobertura rural pode limitar a transmissão. Avalie a distância, o tipo de rede, o consumo de energia e o custo de assinatura.

INSTALAÇÃO
Escolha o local representativo, proteja o equipamento e siga as recomendações de profundidade ou altura. Registre a posição e a data de instalação. Faça uma leitura de referência antes de confiar no sistema.

APLICAÇÃO PRÁTICA
Uma estação meteorológica pode apoiar decisões de irrigação e pulverização. Sensores de solo ajudam a acompanhar umidade, mas precisam ser calibrados e interpretados junto ao tipo de solo e à cultura.

ALERTAS
Defina limites úteis e evite excesso de notificações. Um alerta deve indicar ação possível, responsável e prazo. Revise os limites conforme a estação e o manejo.

CUIDADOS
Verifique bateria, conexão e qualidade do sensor. Dados ausentes podem indicar falha do dispositivo, não mudança do ambiente. Faça manutenção e teste os alertas periodicamente.

PRÓXIMO PASSO
Escolha uma variável crítica, defina o limite de alerta e planeje uma instalação piloto.$$
      ,
      'https://www.youtube.com/watch?v=m1iXbI2Qe2Y',
      0
    ),
    (
      'Drones: mapeamento e análise',
      'Material completo: voo, imagens, ortomosaico e NDVI',
      $$OBJETIVO
Planejar um voo de mapeamento e transformar imagens em mapas úteis para o manejo.

CONCEITOS FUNDAMENTAIS
O drone registra imagens com sobreposição. Um software combina essas imagens em ortomosaico, modelo de elevação e mapas temáticos. A qualidade depende de planejamento, luz, vento, altitude e calibração.

PLANEJAMENTO
Defina a área, o objetivo, a resolução e o horário. A sobreposição lateral e frontal deve ser suficiente para o processamento. Marque obstáculos e planeje pontos de controle quando o projeto exigir maior precisão.

PROCESSAMENTO
Importe as imagens, confira a orientação e remova fotos ruins. Execute o processamento com parâmetros adequados e revise erros, áreas vazias e alinhamento. Exporte o mapa no sistema de coordenadas correto.

NDVI
O NDVI usa refletância para indicar diferenças de vigor vegetal. Ele não mede diretamente produtividade nem diagnose uma doença. Interprete o índice com observação no campo, época da cultura e histórico da área.

APLICAÇÃO PRÁTICA
Compare mapas de datas diferentes, identifique regiões com padrão anormal e faça uma vistoria no campo. Use o mapa para direcionar coleta de amostras, não como diagnóstico final.

CUIDADOS
Evite voar em condições ruins, use equipamentos compatíveis e confirme a licença do software. Guarde o projeto, os arquivos originais e os parâmetros utilizados.

PRÓXIMO PASSO
Planeje um voo piloto, processe o ortomosaico e valide pelo menos três pontos no campo.$$
      ,
      'https://www.youtube.com/watch?v=O8uTWJJAB60',
      0
    ),
    (
      'Planilhas e dados para o agro',
      'Material completo: organização, fórmulas e indicadores',
      $$OBJETIVO
Construir planilhas confiáveis para custos, atividades, estoque e produtividade.

CONCEITOS FUNDAMENTAIS
Uma boa planilha começa com uma pergunta. Defina o que precisa ser acompanhado, quem preencherá os dados e como o resultado será usado. Cada coluna deve representar uma variável clara.

ESTRUTURA
Use uma tabela por tema, com uma linha por evento. Evite misturar dados e cálculos na mesma tabela. Padronize unidades, datas e nomes de produtos. Utilize validação de dados para reduzir erros.

FÓRMULAS
Soma, média, contagem e funções condicionais permitem resumir informações. Fórmulas devem ser simples, documentadas e testadas com exemplos conhecidos. Não apague o dado original ao calcular.

INDICADORES
Custos por hectare, produtividade, tempo de atividade, consumo de insumos e percentual de estoque são exemplos de indicadores. O indicador precisa ter fórmula, unidade, período e referência.

APLICAÇÃO PRÁTICA
Crie uma tabela de aplicações com talhão, data, operação, produto, dose, área e custo. Gere um resumo por talhão e um gráfico de custo. Compare o resultado com o planejamento.

CUIDADOS
Proteja fórmulas importantes, faça cópia de segurança e evite células mescladas em tabelas. Revise valores extremos e confirme se as unidades são consistentes.

PRÓXIMO PASSO
Selecione uma rotina da propriedade e crie uma planilha com dados, fórmulas e um indicador principal.$$
      ,
      'https://www.youtube.com/watch?v=I2taMQ3j6qo',
      0
    ),
    (
      'Análise de dados agrícolas',
      'Material completo: tratamento, interpretação e decisão',
      $$OBJETIVO
Analisar dados agrícolas com método, clareza e foco na decisão.

CONCEITOS FUNDAMENTAIS
Análise de dados transforma registros em informações. O processo começa com uma pergunta, segue pela coleta e limpeza dos dados, passa pela exploração e termina em uma decisão ou hipótese.

QUALIDADE DOS DADOS
Verifique valores ausentes, unidades, datas, duplicidades e erros de digitação. Consulte o responsável pela coleta quando houver dúvida. Nunca substitua um valor desconhecido sem documentar o procedimento.

EXPLORAÇÃO
Use resumo estatístico, distribuição e gráficos para entender o comportamento dos dados. Compare médias, variações e grupos. Identifique valores extremos e confirme se eles representam erro ou ocorrência real.

INTERPRETAÇÃO
Uma diferença observada pode ser causada por solo, clima, manejo ou erro de medição. Formule hipóteses e use dados adicionais para testar. Evite afirmar causalidade com uma única análise.

APLICAÇÃO PRÁTICA
Analise produtividade por talhão, compare safras e relacione o resultado com chuva, variedade e aplicação. Crie um painel simples com indicadores, tendências e alertas.

CUIDADOS
Não selecione apenas os dados que confirmam uma ideia. Documente fontes, filtros e cálculos. Proteja informações pessoais e comerciais.

PRÓXIMO PASSO
Defina uma pergunta de negócio, prepare a base e produza um gráfico acompanhado de uma conclusão verificável.$$
      ,
      'https://www.youtube.com/watch?v=yxk-UOSWhQI',
      0
    ),
    (
      'SIG aplicado ao agronegócio',
      'Material completo: camadas, mapas e análise espacial',
      $$OBJETIVO
Utilizar SIG para organizar informações geográficas e apoiar decisões espaciais.

CONCEITOS FUNDAMENTAIS
Um SIG reúne dados espaciais em camadas. Cada camada pode representar talhões, rios, caminhos, solo, produtividade ou imagens. O sistema permite visualizar, consultar e analisar relações entre essas informações.

SISTEMAS DE COORDENADAS
Antes de trabalhar, confirme o sistema de referência e o datum. Camadas em sistemas diferentes podem parecer deslocadas. Faça transformação apenas com método adequado e preserve os dados originais.

CAMADAS E ATRIBUTOS
Camadas podem ser pontos, linhas ou polígonos. Atributos armazenam informações como nome, área, cultura e data. Use nomes claros e mantenha uma tabela de códigos.

ANÁLISE ESPACIAL
Buffers, recortes, intersecções e classificações ajudam a responder perguntas. Por exemplo, identificar áreas próximas a um curso d’água ou separar talhões por tipo de solo. Sempre revise a escala e a qualidade do dado.

APLICAÇÃO PRÁTICA
Monte um projeto com limites da propriedade, estradas, talhões e áreas de preservação. Gere mapas com legenda, escala, norte e fonte. Use o mapa para planejar acesso, conservação e manejo.

CUIDADOS
Não confunda precisão com exatidão. Revise topologia, áreas e coordenadas. Documente a fonte e o processamento de cada camada.

PRÓXIMO PASSO
Crie um projeto SIG com três camadas e produza um mapa com título, legenda, escala e fonte.$$
      ,
      'https://www.youtube.com/watch?v=9DUSB3f3vMc',
      0
    ),
    (
      'Automação e máquinas inteligentes',
      'Material completo: piloto automático, controle e telemetria',
      $$OBJETIVO
Compreender como máquinas agrícolas usam automação, controle e dados para executar tarefas.

CONCEITOS FUNDAMENTAIS
Automação combina sensores, atuadores, controle e software. Um sistema pode manter direção, ajustar vazão, registrar aplicação ou enviar dados da máquina. A precisão depende da calibração e da integração.

PILOTO AUTOMÁTICO
O piloto mantém a trajetória usando posição e direção. Antes de usar, configure largura, linhas, velocidade e tolerância. Faça testes em área aberta e mantenha o operador pronto para assumir o controle.

CONTROLE DE APLICAÇÃO
O sistema pode ajustar vazão conforme velocidade e taxa desejada. Calibre bicos, bombas e sensores, confirme a unidade e faça uma aplicação de teste. Compare o volume aplicado com o previsto.

TELEMETRIA
Dados de localização, velocidade, combustível e tarefas podem ser enviados para uma plataforma. Use esses dados para acompanhar produtividade, tempo e desvios. Confirme se o operador sabe interpretar os alertas.

APLICAÇÃO PRÁTICA
Defina uma tarefa, prepare o equipamento, execute em área piloto e compare o resultado com o método anterior. Registre falhas, tempo de operação e consumo.

CUIDADOS
Não confie apenas no automático. Faça manutenção, proteja cabos e confirme compatibilidade entre componentes. Mantenha um plano de retorno manual.

PRÓXIMO PASSO
Escolha uma máquina, revise o checklist de calibração e execute um teste controlado.$$
      ,
      'https://www.youtube.com/watch?v=v9HH0JiOkhQ',
      0
    ),
    (
      'Gestão digital da propriedade rural',
      'Material completo: indicadores, planejamento e tomada de decisão',
      $$OBJETIVO
Integrar dados produtivos, financeiros e operacionais em uma rotina de gestão da propriedade.

CONCEITOS FUNDAMENTAIS
Gestão digital significa registrar informações, acompanhar indicadores e usar dados para planejar. Tecnologia só gera valor quando existe processo, responsabilidade e frequência de revisão.

MODELO DE GESTÃO
Defina objetivos, indicadores, fontes de dados e responsáveis. Um painel pode reunir custo por hectare, produtividade, estoque, calendário, clima e status das atividades. Evite muitos indicadores sem ação associada.

PLANEJAMENTO
Use o histórico para definir metas realistas. Faça orçamento por atividade, acompanhe execução e registre desvios. Revisões semanais ajudam a corrigir problemas antes do fim da safra.

APLICAÇÃO PRÁTICA
Crie uma rotina com registro diário de operações, fechamento semanal de custos e revisão mensal dos indicadores. Compare o planejado com o realizado e documente decisões.

INTEGRAÇÃO
Conecte planilhas, sensores, máquinas e plataformas somente após definir padrões. Dados duplicados ou com unidades diferentes prejudicam a análise. Faça uma auditoria periódica.

CUIDADOS
Proteja informações comerciais, defina perfis de acesso e faça cópias de segurança. Não use tecnologia para substituir conversas importantes com equipe e parceiros.

PRÓXIMO PASSO
Escolha cinco indicadores, defina metas e crie uma reunião mensal de revisão baseada nos dados.$$
      ,
      'https://www.youtube.com/watch?v=i0Ccx1-GxIc',
      0
    )
)
insert into public.lessons (course_id, title, description, video_url, position)
select c.id, s.title, s.description, s.video_url, s.position
from lesson_seed s
join public.courses c on c.title = s.course_title
where not exists (
  select 1
  from public.lessons l
  where l.course_id = c.id
    and l.title = s.title
);
