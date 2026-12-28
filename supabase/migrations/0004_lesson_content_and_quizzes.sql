-- Amplia o material das aulas e cria quizzes objetivos para os cursos
-- iniciantes, intermediários e avançados.

create table if not exists public.lesson_quiz_questions (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  position integer not null,
  prompt text not null,
  options jsonb not null,
  correct_option smallint not null check (correct_option between 0 and 4),
  created_at timestamptz not null default now(),
  unique(lesson_id, position),
  constraint lesson_quiz_questions_options_check
    check (jsonb_typeof(options) = 'array' and jsonb_array_length(options) = 5)
);

create table if not exists public.lesson_quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  score integer not null check (score between 0 and 5),
  attempted_at timestamptz not null default now(),
  unique(user_id, lesson_id)
);

create index if not exists lesson_quiz_questions_lesson_idx
  on public.lesson_quiz_questions(lesson_id, position);
create index if not exists lesson_quiz_attempts_user_idx
  on public.lesson_quiz_attempts(user_id);

with lesson_updates (course_title, description) as (
  values
    (
      'Informática básica para o agronegócio',
      $$OBJETIVO
Ao final desta aula, você será capaz de usar computador ou celular com mais segurança, organizar documentos digitais e criar uma planilha simples para acompanhar atividades da propriedade.

O QUE É INFORMÁTICA NO CAMPO
Informática é o uso organizado de equipamentos, programas e redes para registrar, consultar e compartilhar informações. No agronegócio, ela ajuda a controlar custos, guardar documentos, acompanhar aplicações, organizar estoque e comunicar informações entre equipe, produtores e fornecedores.

UMA ROTINA DIGITAL SEGURA
Comece separando os dados pessoais dos dados da propriedade. Use uma conta exclusiva para o trabalho, uma senha longa e diferente das demais, e autenticação em dois fatores quando disponível. Não compartilhe senhas pelo WhatsApp ou e-mail. Antes de abrir um link, confira o remetente e o endereço mostrado pelo navegador.

ARQUIVOS E PASTAS
Crie uma estrutura simples, por exemplo: “Ano / Tipo de atividade / Talhão”. Use nomes claros, como “2026-01-15_aplicacao_talhao-A.pdf”. Evite nomes genéricos como “arquivo final” ou “novo documento”. A extensão do arquivo — PDF, XLSX ou JPG — informa o tipo. Faça cópia de segurança em outro dispositivo ou na nuvem.

PLANILHAS PARA O DIA A DIA
Uma planilha deve ter uma linha por registro e uma coluna por informação. Para controlar uma aplicação, use data, talhão, operação, produto, dose, área, quantidade aplicada e custo. Mantenha unidades iguais e não misture textos com números em uma mesma coluna. Use filtros e fórmulas simples para somar, calcular média ou comparar períodos.

CELULAR, COMPUTADOR E INTERNET
Atualize o sistema e os aplicativos, bloqueie o aparelho e evite usar redes Wi-Fi abertas para acessar contas importantes. Quando precisar usar uma rede pública, confirme a origem e não faça operações financeiras. Em áreas rurais, teste a cobertura antes de depender de uma plataforma online.

ERROS COMUNS
Salvar apenas no celular, usar a mesma senha em tudo, abrir anexos desconhecidos e apagar o arquivo original após uma edição são erros frequentes. Outro problema é registrar dados sem unidade, como “15” sem indicar litro, quilo ou hectare.

CHECKLIST DE PRÁTICA
Crie uma pasta de documentos da propriedade; configure autenticação em dois fatores; faça uma cópia de segurança; monte uma planilha com seis colunas; teste um filtro; e revise os nomes dos arquivos. Registre a pessoa responsável por manter os dados atualizados.

PRÓXIMO PASSO
Escolha uma rotina real — custos, estoque ou aplicações — e transforme-a em uma planilha simples. Depois, compare o tempo gasto e os erros encontrados antes e depois da organização digital.$$
    ),
    (
      'GPS agrícola e georreferenciamento',
      $$OBJETIVO
Compreender como o GPS determina posição, como os sistemas de coordenadas funcionam e como evitar deslocamentos em mapas e máquinas.

O QUE É GPS
O GPS recebe sinais de satélites e calcula uma posição com base no tempo de viagem dos sinais. O resultado é uma coordenada formada por latitude e longitude, ou por outro sistema projetado. A qualidade depende do receptor, da correção aplicada, da quantidade de satélites visíveis e do ambiente.

PRECISÃO E ACURÁCIA
Precisão indica repetibilidade: resultados próximos uns dos outros. Acurácia indica proximidade do ponto real. Um receptor pode ser muito repetitivo e ainda assim estar deslocado. Por isso, compare o equipamento com um ponto conhecido e registre o erro observado.

SISTEMAS DE COORDENADAS
Latitude e longitude são coordenadas geográficas. Sistemas projetados transformam a superfície em unidades métricas, úteis para calcular áreas e distâncias. Datum é o referencial usado para representar a Terra. Misturar dados de datums ou sistemas diferentes pode deslocar limites e pontos.

CORREÇÕES E TIPOS DE GPS
GPS sem correção atende navegação geral, mas pode apresentar erro maior. Correções por estação, rede ou satélite aumentam a precisão. A escolha depende da atividade: delimitação de área, direção de máquina e aplicação de insumos exigem níveis diferentes.

USO EM MÁQUINAS
Antes de operar, confirme a antena, o sistema de coordenadas, a calibração e o sinal. Faça uma leitura em ponto conhecido, teste a orientação e observe a perda de sinal. Em plantio ou aplicação, mantenha o operador atento e use o modo automático apenas após a validação.

COLETA DE CAMPO
Ao coletar um ponto, espere a posição estabilizar e registre também data, hora, atividade e observação. Para uma área, percorra o contorno em velocidade adequada e revise a continuidade da linha. Não confunda a área capturada com a área real sem verificar o mapa.

ERROS COMUNS
Usar o sistema errado, não calibrar a antena, confundir precisão com acurácia e combinar mapas de fontes diferentes são erros frequentes. Outro problema é confiar em uma leitura isolada sem comparar o ponto com referências do campo.

CHECKLIST DE PRÁTICA
Confirme o sistema; escolha o tipo de correção; teste o ponto conhecido; registre o erro; valide a área; revise o mapa; e guarde os arquivos originais. Faça uma segunda leitura em local conhecido para confirmar a estabilidade.

PRÓXIMO PASSO
Colete um ponto de referência, compare duas leituras e descreva o erro observado. Depois, aplique o mesmo procedimento em uma área pequena.$$
    ),
    (
      'Introdução aos drones agrícolas',
      $$OBJETIVO
Conhecer tipos de drones, planejar operações seguras e escolher a aplicação adequada ao objetivo da propriedade.

O QUE É UM DRONE AGRÍCOLA
Um drone é uma aeronave remotamente pilotada. Para o agro, ele pode capturar imagens, produzir mapas, monitorar culturas ou aplicar produtos. A finalidade define o equipamento: um drone de mapeamento não possui necessariamente tanque, bomba e bicos adequados para pulverização.

COMPONENTES E CAPACIDADES
Considere câmera ou sensor, autonomia, alcance, carga útil, velocidade, precisão de posicionamento e capacidade de trabalhar com vento. Também avalie suporte técnico, peças de reposição, software e custo de operação. A autonomia indicada pelo fabricante deve ser testada em condições reais.

PLANEJAMENTO DO VOO
Defina objetivo, área, altura, sobreposição, horário e pontos de decolagem. Confira vento, chuva, temperatura, obstáculos, pessoas próximas e acesso à área. Monte um plano de emergência e mantenha uma rota de retorno segura.

REGULAMENTAÇÃO E RESPONSABILIDADE
Antes de operar, consulte as regras vigentes da autoridade aeronáutica e dos órgãos responsáveis pela aplicação. Confirme documentação do operador, da aeronave e da atividade. Respeite limites de altura, distância e áreas sensíveis. A responsabilidade pela operação permanece com o piloto.

APLICAÇÃO AGRÍCOLA
Para pulverização, confirme produto, dose, volume, faixa de aplicação, deriva e condição do vento. Calibre o sistema e faça uma aplicação piloto em área pequena. Observe cobertura, vazão e uniformidade. Um voo não deve ser realizado apenas para “terminar rápido”.

SEGURANÇA DE OPERAÇÃO
Faça inspeção visual, confirme bateria, hélices, sensores e comunicação. Nunca voe com pessoas abaixo da rota, não ultrapasse o limite de carga e não improvise reparos. Use equipamento de proteção e mantenha uma área segura para decolagem e pouso.

ERROS COMUNS
Ignorar o vento, usar bateria inadequada, voar sem plano, confundir mapeamento com pulverização e não registrar o voo são erros frequentes. Outro problema é usar a mesma configuração em culturas e condições diferentes.

CHECKLIST DE PRÁTICA
Defina o objetivo; consulte regras; avalie clima e obstáculos; confira aeronave e bateria; registre o plano; execute o voo; observe o resultado; e documente manutenção. Sempre tenha um procedimento de retorno manual.

PRÓXIMO PASSO
Elabore um checklist de pré-vôo para uma atividade específica e revise-o com um operador habilitado antes do primeiro voo.$$
    ),
    (
      'Agricultura de precisão',
      $$OBJETIVO
Identificar a variabilidade dentro da área e transformar dados espaciais em decisões de manejo mais eficientes.

O QUE É AGRICULTURA DE PRECISÃO
Agricultura de precisão é o manejo baseado na diferença entre locais. Em vez de tratar toda a área como uniforme, o produtor usa dados para localizar variações de solo, planta, produtividade, relevo ou clima e aplicar recursos conforme a necessidade.

VARIABILIDADE ESPACIAL
Variabilidade é a diferença observada entre pontos ou regiões. Uma área pode apresentar produtividade alta em uma faixa e baixa em outra. Antes de concluir a causa, compare dados de várias épocas e observe o campo. Uma única imagem pode ser influenciada por clima, estádio da cultura ou erro de coleta.

DADOS E FONTES
Dados úteis incluem mapas de produtividade, análise de solo, imagens, elevação, registros de aplicação e histórico de safra. Cada dado precisa estar georreferenciado, ter data, unidade e fonte. Dados de diferentes períodos devem ser comparados com cuidado.

ZONAS DE MANEJO
Zonas são regiões com comportamento semelhante. Para criá-las, combine dados relevantes e valide com observações no campo. Uma zona não é uma “linha de divisão” automática: ela precisa ter sentido agronômico e permitir uma ação prática.

APLICAÇÃO EM TAXA VARIÁVEL
O equipamento ajusta a quantidade aplicada conforme a posição. Antes de operar, confirme o mapa, a largura, o sistema de coordenadas, a calibração e o limite de aplicação. Faça um teste em área pequena e compare o volume aplicado com o previsto.

VALIDAÇÃO
Uma decisão precisa ser testada. Use área de referência, compare com o método anterior e registre custo, produtividade e qualidade. Se o resultado não confirmar a hipótese, revise o dado ou a estratégia.

ERROS COMUNS
Confundir correlação com causa, criar zonas com dados insuficientes, usar mapas de diferentes sistemas e automatizar uma decisão sem validar são erros frequentes. Também é comum usar uma tecnologia sofisticada para resolver um problema simples.

CHECKLIST DE PRÁTICA
Defina a pergunta; reúna dados; confirme unidades e sistemas; observe o campo; crie hipótese; faça área piloto; compare resultados; e documente a decisão.

PRÓXIMO PASSO
Selecione uma área com variação visível e monte uma hipótese de manejo. Escolha um indicador que permita validar o resultado em uma safra.$$
    ),
    (
      'Sensores, IoT e monitoramento do campo',
      $$OBJETIVO
Entender como sensores coletam dados, como a conectividade transmite esses dados e como transformar alertas em ação.

O QUE É IoT
IoT, ou Internet das Coisas, é a conexão de dispositivos capazes de medir, registrar e enviar informações. No agro, sensores podem acompanhar temperatura, umidade, chuva, nível de água, pressão ou estado de equipamentos.

ARQUITETURA DO SISTEMA
Um sistema de IoT inclui sensor, energia, comunicação, gateway ou roteador, plataforma e usuário. A qualidade depende de todos os componentes. Uma estação pode medir bem, mas perder dados se a cobertura ou a energia falharem.

CONECTIVIDADE RURAL
Avalie distância, tipo de rede, consumo de dados e custo de assinatura. Em área sem cobertura, pode ser necessário repetidor, antena ou comunicação por rádio. Teste o sinal no local antes de instalar o equipamento.

INSTALAÇÃO E CALIBRAÇÃO
Escolha o local representativo, respeite altura ou profundidade e proteja o equipamento. Registre a posição e a data de instalação. Compare a leitura com método conhecido e ajuste quando necessário. Sensores de solo precisam ser interpretados junto ao tipo de solo e à cultura.

ALERTAS ÚTEIS
Um alerta deve indicar o que aconteceu, o limite escolhido e a ação possível. Evite notificações excessivas. Defina responsável, prazo e procedimento. Revise os limites conforme a estação e o manejo.

DADOS AUSENTES
Uma lacuna pode indicar falha de sensor, bateria, comunicação ou plataforma. Antes de concluir que o ambiente mudou, confira o equipamento e o histórico. Mantenha registros de manutenção e testes.

ERROS COMUNS
Instalar em local não representativo, não calibrar, depender de internet sem teste, ignorar bateria e criar alertas sem responsável são erros frequentes. Outro problema é achar que o dado do sensor substitui a observação do campo.

CHECKLIST DE PRÁTICA
Defina a variável; escolha o local; confirme energia e rede; instale; compare com referência; configure alerta; teste a mensagem; e registre a manutenção.

PRÓXIMO PASSO
Escolha uma variável crítica da propriedade e planeje uma instalação piloto com limite de alerta e responsável pela resposta.$$
    ),
    (
      'Drones: mapeamento e análise',
      $$OBJETIVO
Planejar um voo, processar imagens e interpretar mapas como ortomosaico e NDVI sem transformar o mapa em diagnóstico automático.

PLANEJAMENTO DO VOO
Defina área, objetivo, resolução, altura, sobreposição e horário. Quanto maior a resolução necessária, menor pode ser a altura. Sobreposição lateral e frontal é necessária para o software alinhar as imagens. Avalie vento, luz, obstáculos e locais seguros de pouso.

QUALIDADE DAS IMAGENS
Evite voar com luz muito baixa ou mudança forte de sombra. Confirme foco, exposição e estabilidade. Antes de iniciar, faça um teste curto e revise as primeiras imagens. Remova fotos borradas, incompletas ou com erro de posição.

ORTOMOSAICO
Ortomosaico é uma composição de imagens alinhadas em um único mapa. O processamento depende da quantidade e qualidade das fotos. Revise áreas vazias, distorções e alinhamento. Exporte no sistema de coordenadas correto.

MODELO DE ELEVAÇÃO
O modelo representa a altura do terreno ou da superfície. Ele pode apoiar análise de relevo e drenagem, mas precisa ser interpretado com a escala e a qualidade do voo. Erros de alinhamento podem criar formas inexistentes.

NDVI
NDVI é um índice baseado na refletância para indicar diferenças de vigor vegetal. Ele não identifica automaticamente doença, praga ou deficiência. Um valor pode mudar com estádio da cultura, solo exposto, sombra e condições de iluminação.

VALIDAÇÃO NO CAMPO
Selecione pontos com diferentes valores no mapa e faça vistoria. Compare o que aparece na imagem com planta, solo, umidade e histórico. Use o mapa para direcionar a coleta, não como diagnóstico final.

ERROS COMUNS
Voar sem sobreposição, processar imagens ruins, não conferir coordenadas e interpretar NDVI sem observação são erros frequentes. Outro problema é comparar mapas de datas com condições de luz ou cultura diferentes.

CHECKLIST DE PRÁTICA
Planeje; confirme clima; execute; revise imagens; processe; confira coordenadas; gere mapas; valide no campo; e guarde os arquivos originais.

PRÓXIMO PASSO
Planeje um voo piloto, gere um ortomosaico e valide pelo menos três pontos no campo, incluindo uma área com valor alto e outra com valor baixo.$$
    ),
    (
      'Planilhas e dados para o agro',
      $$OBJETIVO
Criar planilhas confiáveis para registrar atividades, custos, estoque e produtividade, com fórmulas simples e indicadores úteis.

COMO DESENHAR UMA PLANILHA
Comece pela pergunta: “qual decisão esta planilha precisa apoiar?”. Defina os dados necessários, quem preencherá, a frequência e o responsável pela revisão. Uma planilha bem desenhada evita retrabalho e erros de interpretação.

ESTRUTURA DE TABELA
Use uma linha por evento e uma coluna por variável. Não misture períodos, unidades ou tipos de dado. Para aplicações, registre data, talhão, operação, produto, dose, área, quantidade e custo. Use cabeçalhos curtos e claros.

PADRONIZAÇÃO
Padronize nomes de talhões, produtos e unidades. Evite variantes como “TALHAO A”, “Talhão-a” e “A”. Use listas de validação para limitar opções. Datas devem ter formato consistente e números não devem conter símbolos ou texto.

FÓRMULAS
Fórmulas devem ser simples, testadas e documentadas. Use soma para totalizar, média para comparar, contagem para contar registros e condições para classificar. Não substitua o dado original por uma fórmula sem preservar o registro.

INDICADORES
Indicadores precisam de fórmula, unidade, período e objetivo. Exemplos: custo por hectare, produtividade por talhão, consumo de insumo e tempo de atividade. Um indicador só é útil quando permite uma ação.

GRÁFICOS E RESUMOS
Gráficos ajudam a visualizar tendência, mas devem usar dados consistentes. Confirme o período, a unidade e a legenda. Evite gráficos com muitas categorias ou eixos sem escala clara.

ERROS COMUNS
Células mescladas, fórmulas quebradas, unidades diferentes, dados duplicados e nomes inconsistentes são erros frequentes. Outro problema é usar filtros sem confirmar que a tabela inteira foi selecionada.

CHECKLIST DE PRÁTICA
Defina a pergunta; padronize entradas; valide dados; teste fórmulas; gere resumo; confira unidades; faça cópia de segurança; e registre o responsável pela atualização.

PRÓXIMO PASSO
Monte uma planilha de uma rotina real, calcule um indicador e compare o resultado com o planejamento. Peça a outra pessoa para revisar a estrutura.$$
    ),
    (
      'Análise de dados agrícolas',
      $$OBJETIVO
Transformar dados de campo em evidências, gráficos e decisões, mantendo qualidade e transparência no processo.

O PROCESSO DE ANÁLISE
Uma análise começa com uma pergunta. Depois, identifica-se a fonte, prepara-se a base, explora-se o comportamento dos dados e comunica-se uma conclusão. Cada etapa deve ser registrada para permitir revisão.

QUALIDADE DOS DADOS
Confira valores ausentes, unidades, datas, duplicidades e erros de digitação. Não elimine um dado apenas porque ele parece diferente. Verifique a origem e documente qualquer correção. Dados de períodos ou áreas diferentes podem exigir filtros separados.

ESTATÍSTICA DESCRITIVA
Média, mediana, mínimo, máximo e desvio ajudam a resumir os dados. A média pode ser influenciada por valores extremos; a mediana representa o centro da distribuição. Use gráficos para observar a forma dos dados.

VALORES EXTREMOS
Um valor extremo pode ser erro ou uma ocorrência real. Confirme com a fonte e com o campo. Nunca substitua um valor desconhecido por um número arbitrário sem registrar o procedimento.

COMPARAÇÃO E TENDÊNCIA
Compare grupos, talhões ou safras com a mesma unidade e período. Analise tendência, mas considere clima, variedade e manejo. Uma diferença observada não prova causa; ela gera uma hipótese.

INTERPRETAÇÃO E DECISÃO
Conclua apenas o que os dados permitem. Relacione a análise ao objetivo, indique limitações e proponha uma ação verificável. Uma boa decisão deve dizer o que será feito, por quem, em qual prazo e como será avaliado.

ERROS COMUNS
Selecionar apenas dados favoráveis, misturar unidades, comparar períodos diferentes e confundir correlação com causa são erros frequentes. Outro problema é apresentar um gráfico sem explicar o método.

CHECKLIST DE PRÁTICA
Defina a pergunta; revise dados; documente filtros; gere resumo; examine extremos; faça gráfico; formule hipótese; e proponha ação com limite de avaliação.

PRÓXIMO PASSO
Escolha uma pergunta de negócio, prepare uma base e produza uma conclusão acompanhada de uma limitação e uma próxima ação.$$
    ),
    (
      'SIG aplicado ao agronegócio',
      $$OBJETIVO
Organizar dados espaciais em camadas, realizar análises simples e produzir mapas claros para decisões agrícolas.

O QUE É SIG
SIG é um Sistema de Informação Geográfica. Ele relaciona posição com atributos, permitindo visualizar mapas, consultar dados e analisar relações espaciais. Uma camada pode representar talhão, estrada, rio, solo, produtividade ou área de preservação.

TIPOS DE DADOS
Pontos representam locais, linhas representam caminhos ou cursos, e polígonos representam áreas. Cada camada possui atributos, como nome, área, cultura ou data. A qualidade depende da origem, escala e método de coleta.

SISTEMA DE COORDENADAS
Antes de analisar, confirme o sistema de referência e o datum. Camadas em sistemas diferentes podem aparecer deslocadas. Transformações devem ser documentadas e os dados originais preservados.

ANÁLISE ESPACIAL
Buffers criam uma faixa ao redor de um elemento. Recortes selecionam uma área. Interseções combinam camadas. Essas operações respondem perguntas como “quais talhões estão próximos a um curso d’água?” ou “qual área pertence a uma zona de solo?”.

MAPAS PROFISSIONAIS
Um mapa deve indicar título, legenda, escala, norte, fonte e data. Use cores com contraste e evite símbolos confusos. O mapa precisa ser compreendido sem depender de uma explicação oral.

TOPOLOGIA E QUALIDADE
Verifique limites que se cruzam, áreas sem fechamento e polígonos duplicados. Compare a camada com imagens ou observações no campo. A precisão do mapa deve ser compatível com o uso previsto.

ERROS COMUNS
Misturar sistemas, usar escala inadequada, apagar dados originais e produzir mapas sem legenda são erros frequentes. Outro problema é usar uma camada antiga para decisão atual.

CHECKLIST DE PRÁTICA
Defina a pergunta; confirme sistema; importe dados; revise topologia; execute análise; gere mapa; confira escala e fonte; e guarde o projeto.

PRÓXIMO PASSO
Crie um projeto com três camadas e produza um mapa contendo título, legenda, escala, norte e fonte.$$
    ),
    (
      'Automação e máquinas inteligentes',
      $$OBJETIVO
Compreender os componentes de uma máquina automatizada, configurar testes seguros e interpretar dados de operação.

O QUE É AUTOMAÇÃO
Automação combina sensores, atuadores, controle e software. A máquina recebe informações, toma decisões programadas e executa uma ação. Em agricultura, pode manter direção, ajustar vazão, controlar velocidade ou registrar tarefas.

PILOTO AUTOMÁTICO
O piloto usa posição e direção para manter a trajetória. Configure largura, linhas, velocidade e tolerância. Faça testes em área aberta, mantenha o operador pronto para assumir o controle e confirme o procedimento de saída do automático.

CONTROLE DE APLICAÇÃO
O sistema ajusta vazão conforme velocidade e taxa desejada. Calibre bicos, bombas, sensores e unidade. Faça uma aplicação piloto e compare o volume previsto com o aplicado. Verifique também a uniformidade.

TELEMETRIA
Telemetria envia dados da máquina, como posição, velocidade, combustível e tarefa. Use esses dados para acompanhar produtividade, tempo de operação e desvios. Defina quem responde aos alertas e como os dados são registrados.

INTEGRAÇÃO
Uma máquina pode usar dados de mapa, GPS, sensores e plataforma. Confirme compatibilidade, formatos e atualização. Evite usar dados sem verificar sistema de coordenadas e unidade.

SEGURANÇA
Faça inspeção, mantenha proteção física, proteja cabos e teste o retorno manual. Não deixe o operador dependente apenas da tela. Mantenha um plano de emergência e treinamento.

ERROS COMUNS
Não calibrar, usar mapa errado, confiar no automático sem teste e não manter retorno manual são erros frequentes. Outro problema é esperar que a máquina corrija uma configuração inadequada.

CHECKLIST DE PRÁTICA
Defina a tarefa; revise a máquina; confirme unidades; calibre; teste em área piloto; compare resultado; registre falhas; e faça manutenção.

PRÓXIMO PASSO
Escolha uma máquina, revise o checklist de calibração e execute um teste controlado com área de referência.$$
    ),
    (
      'Gestão digital da propriedade rural',
      $$OBJETIVO
Integrar dados produtivos, financeiros e operacionais em uma rotina de gestão baseada em indicadores e responsabilidades.

GESTÃO DIGITAL
Gestão digital é o uso de registros, sistemas e indicadores para planejar, acompanhar e revisar decisões. Tecnologia não substitui processos: ela exige dados confiáveis, rotina de atualização e pessoas responsáveis.

OBJETIVOS E INDICADORES
Defina o que precisa melhorar: custo, produtividade, prazo, estoque, qualidade ou risco. Escolha poucos indicadores com fórmula, unidade, período e meta. Evite painéis com muitas informações sem ação associada.

PLANEJAMENTO
Use o histórico para criar metas realistas. Faça orçamento por atividade, registre a execução e compare planejado com realizado. Revisões semanais ajudam a corrigir problemas antes do fim da safra.

ROTINA DE DADOS
Crie um calendário: registro diário das operações, fechamento semanal dos custos e revisão mensal dos indicadores. Defina quem registra, quem valida e quem decide. A rotina deve funcionar mesmo quando a internet falha.

INTEGRAÇÃO DE SISTEMAS
Conecte planilhas, sensores, máquinas e plataformas somente após definir padrões. Dados duplicados ou com unidades diferentes prejudicam a análise. Faça auditoria periódica e mantenha uma fonte oficial.

SEGURANÇA E PRIVACIDADE
Proteja informações comerciais, defina perfis de acesso e faça cópia de segurança. Use contas individuais e remova acessos de pessoas que deixaram a equipe. Não compartilhe documentos sensíveis em grupos públicos.

ERROS COMUNS
Criar painel sem responsável, registrar dados sem rotina, misturar unidades e usar indicadores sem meta são erros frequentes. Outro problema é confiar em tecnologia sem validar o processo manual.

CHECKLIST DE PRÁTICA
Defina objetivo; escolha indicadores; estabeleça responsável; crie calendário; valide dados; revise metas; documente decisões; e faça backup.

PRÓXIMO PASSO
Escolha cinco indicadores, defina metas e organize uma reunião mensal de revisão baseada nos dados.$$
    )
)
update public.lessons l
set description = u.description
from public.courses c
join lesson_updates u on u.course_title = c.title
where l.course_id = c.id
  and l.title like 'Material completo:%';

with quiz_seed (course_title, position, prompt, options, correct_option) as (
  values
    ('Informática básica para o agronegócio', 0, 'Qual prática melhora mais a segurança de uma conta de trabalho?',
      '["Usar a mesma senha em vários serviços","Criar uma senha longa e exclusiva","Anotar a senha em um grupo público","Compartilhar a senha com todos","Usar apenas o nome da propriedade"]'::jsonb, 1),
    ('Informática básica para o agronegócio', 1, 'Qual é a melhor estrutura para uma planilha de aplicações?',
      '["Uma linha por atividade e colunas por variável","Uma coluna para várias datas","Todos os dados em uma única célula","Uma linha por cada unidade usada","Arquivos separados para cada número"]'::jsonb, 0),
    ('Informática básica para o agronegócio', 2, 'Por que é importante padronizar unidades?',
      '["Para deixar a planilha mais colorida","Para evitar comparar valores incompatíveis","Para reduzir o número de linhas","Para eliminar a necessidade de revisão","Para impedir o uso de fórmulas"]'::jsonb, 1),
    ('Informática básica para o agronegócio', 3, 'O que deve ser feito antes de abrir um link recebido por mensagem?',
      '["Abrir rapidamente para testar","Confirmar remetente e endereço","Encaminhar para toda a equipe","Desativar o antivírus","Digitar a senha solicitada"]'::jsonb, 1),
    ('Informática básica para o agronegócio', 4, 'Qual é uma rotina adequada de backup?',
      '["Guardar apenas no celular","Manter uma única cópia local","Fazer cópia em outro local e revisar","Excluir arquivos antigos sempre","Salvar somente após o fim da safra"]'::jsonb, 2),

    ('GPS agrícola e georreferenciamento', 0, 'O que representa uma coordenada geográfica?',
      '["Uma lista de produtos","Uma posição em latitude e longitude","Um gráfico de produtividade","Uma unidade de peso","Uma medida de chuva"]'::jsonb, 1),
    ('GPS agrícola e georreferenciamento', 1, 'Por que o datum precisa ser confirmado?',
      '["Para mudar a unidade de custo","Para evitar deslocamento entre mapas","Para aumentar o volume aplicado","Para escolher o produto","Para conectar o celular"]'::jsonb, 1),
    ('GPS agrícola e georreferenciamento', 2, 'Qual é a diferença principal entre precisão e acurácia?',
      '["Precisão é repetibilidade; acurácia é proximidade do valor real","Precisão é preço; acurácia é velocidade","Precisão é área; acurácia é peso","Não existe diferença","Precisão é data; acurácia é produto"]'::jsonb, 0),
    ('GPS agrícola e georreferenciamento', 3, 'Qual procedimento deve ocorrer antes de usar o GPS em uma máquina?',
      '["Aumentar a velocidade","Confirmar sistema, correção e calibração","Desligar o receptor","Excluir os mapas antigos","Usar qualquer datum"]'::jsonb, 1),
    ('GPS agrícola e georreferenciamento', 4, 'O que deve ser feito ao coletar um ponto?',
      '["Registrar apenas o número","Aguardar estabilização e registrar contexto","Mover o receptor rapidamente","Excluir leituras diferentes","Usar sempre a primeira leitura"]'::jsonb, 1),

    ('Introdução aos drones agrícolas', 0, 'Qual é o primeiro passo para planejar um voo?',
      '["Escolher a música","Definir objetivo e área","Comprar qualquer bateria","Ignorar o clima","Aumentar a altura"]'::jsonb, 1),
    ('Introdução aos drones agrícolas', 1, 'Por que é necessário consultar regras vigentes?',
      '["Para escolher a cor do drone","Para operar dentro das responsabilidades legais","Para aumentar a carga útil","Para evitar qualquer manutenção","Para reduzir o custo do produto"]'::jsonb, 1),
    ('Introdução aos drones agrícolas', 2, 'Qual fator é essencial antes de uma pulverização?',
      '["Apenas a aparência do drone","Calibração, dose, deriva e vento","O número de seguidores","A cor do tanque","A distância da oficina"]'::jsonb, 1),
    ('Introdução aos drones agrícolas', 3, 'O que deve ser confirmado antes de decolar?',
      '["Bateria, hélices, sensores e comunicação","Somente o horário","Apenas o produto","Apenas o vento","Somente a altura"]'::jsonb, 0),
    ('Introdução aos drones agrícolas', 4, 'Qual atitude representa operação segura?',
      '["Voar sobre pessoas","Manter plano de emergência e retorno","Ignorar a manutenção","Usar carga acima do limite","Não registrar o voo"]'::jsonb, 1),

    ('Agricultura de precisão', 0, 'Qual é a ideia central da agricultura de precisão?',
      '["Tratar toda a área como uniforme","Gerenciar diferenças dentro da área","Eliminar todos os dados","Usar apenas uma imagem","Aplicar sempre a mesma dose"]'::jsonb, 1),
    ('Agricultura de precisão', 1, 'O que é uma zona de manejo?',
      '["Uma região com comportamento semelhante","Uma linha de transporte","Uma unidade de peso","Uma planilha vazia","Um tipo de produto"]'::jsonb, 0),
    ('Agricultura de precisão', 2, 'Por que uma zona deve ser validada no campo?',
      '["Para confirmar o significado agronômico","Para aumentar o custo","Para apagar o mapa","Para mudar o sistema de coordenadas","Para substituir a coleta"]'::jsonb, 0),
    ('Agricultura de precisão', 3, 'Qual é a finalidade da aplicação em taxa variável?',
      '["Usar a mesma quantidade em todo ponto","Ajustar a quantidade conforme a posição","Eliminar o operador","Aumentar o tamanho do talhão","Impedir a calibração"]'::jsonb, 1),
    ('Agricultura de precisão', 4, 'Por que correlação não prova causa?',
      '["Porque dados podem ser influenciados por outros fatores","Porque mapas nunca têm erro","Porque toda análise é automática","Porque o campo não muda","Porque custos são iguais"]'::jsonb, 0),

    ('Sensores, IoT e monitoramento do campo', 0, 'O que significa IoT no contexto agrícola?',
      '["Dispositivos conectados que coletam e enviam dados","Uma marca de fertilizante","Um sistema de plantio manual","Uma unidade de área","Um tipo de máquina"]'::jsonb, 0),
    ('Sensores, IoT e monitoramento do campo', 1, 'Qual componente pode impedir o funcionamento mesmo com sensor correto?',
      '["Falta de energia ou conectividade","A cor da caixa","A unidade de custo","A legenda do mapa","A altura do teto"]'::jsonb, 0),
    ('Sensores, IoT e monitoramento do campo', 2, 'Por que o sensor deve ser instalado em local representativo?',
      '["Para medir a condição real da área","Para aumentar o alcance do Wi-Fi","Para eliminar a calibração","Para reduzir o número de dados","Para mudar o tipo de solo"]'::jsonb, 0),
    ('Sensores, IoT e monitoramento do campo', 3, 'O que deve acontecer quando um alerta é emitido?',
      '["O responsável deve avaliar e agir","A mensagem deve ser ignorada","O sensor deve ser desligado","A área deve ser apagada","A conexão deve ser removida"]'::jsonb, 0),
    ('Sensores, IoT e monitoramento do campo', 4, 'O que pode causar dados ausentes?',
      '["Falha de bateria, comunicação ou sensor","Somente chuva","Somente vento","Somente aumento de custo","Somente mudança de cultura"]'::jsonb, 0),

    ('Drones: mapeamento e análise', 0, 'Por que a sobreposição entre fotos é importante?',
      '["Para permitir alinhamento no processamento","Para reduzir o número de imagens","Para aumentar o peso do drone","Para impedir a geração de mapas","Para mudar a cultura"]'::jsonb, 0),
    ('Drones: mapeamento e análise', 1, 'O que é ortomosaico?',
      '["Uma composição alinhada de imagens","Uma planilha de custos","Uma medida de temperatura","Um tipo de solo","Uma antena"]'::jsonb, 0),
    ('Drones: mapeamento e análise', 2, 'O que o NDVI indica?',
      '["Diferenças de vigor vegetal","A quantidade de combustível","O nome do talhão","O preço do produto","A profundidade do solo"]'::jsonb, 0),
    ('Drones: mapeamento e análise', 3, 'Por que o NDVI não é diagnóstico final?',
      '["Porque sombras e estádio podem influenciar o índice","Porque o NDVI sempre mede doença","Porque não existe erro de imagem","Porque o índice substitui o campo","Porque a cultura não muda"]'::jsonb, 0),
    ('Drones: mapeamento e análise', 4, 'Qual é a melhor forma de validar um mapa?',
      '["Observar pontos no campo","Aceitar toda a imagem","Apagar áreas diferentes","Usar apenas uma foto","Ignorar o sistema de coordenadas"]'::jsonb, 0),

    ('Planilhas e dados para o agro', 0, 'Qual é a melhor estrutura de uma tabela de registros?',
      '["Uma linha por evento e uma coluna por variável","Uma célula para todos os dados","Uma coluna por dia da semana","Uma linha por unidade","Uma tabela sem cabeçalho"]'::jsonb, 0),
    ('Planilhas e dados para o agro', 1, 'Por que listas de validação são úteis?',
      '["Para padronizar nomes e opções","Para apagar fórmulas","Para aumentar o tamanho do arquivo","Para evitar dados históricos","Para misturar unidades"]'::jsonb, 0),
    ('Planilhas e dados para o agro', 2, 'Qual é a função de uma fórmula?',
      '["Calcular um resultado a partir de dados","Mudar a imagem do arquivo","Excluir o dado original","Criar um novo talhão","Impedir filtros"]'::jsonb, 0),
    ('Planilhas e dados para o agro', 3, 'O que um indicador precisa informar?',
      '["Fórmula, unidade, período e objetivo","Somente uma cor","Somente o nome da planilha","Somente o usuário","Somente o ano"]'::jsonb, 0),
    ('Planilhas e dados para o agro', 4, 'Qual prática protege o trabalho da planilha?',
      '["Fazer cópia de segurança e revisar fórmulas","Guardar apenas em uma célula","Excluir o histórico","Usar nomes aleatórios","Compartilhar a senha"]'::jsonb, 0),

    ('Análise de dados agrícolas', 0, 'Qual é o primeiro passo de uma análise?',
      '["Definir uma pergunta","Criar um gráfico bonito","Excluir valores extremos","Misturar unidades","Apagar a fonte"]'::jsonb, 0),
    ('Análise de dados agrícolas', 1, 'Por que a qualidade dos dados deve ser revisada?',
      '["Para evitar conclusões baseadas em erros","Para aumentar o número de linhas","Para eliminar o registro original","Para mudar o objetivo","Para usar apenas médias"]'::jsonb, 0),
    ('Análise de dados agrícolas', 2, 'O que deve ser feito com um valor extremo?',
      '["Confirmar a fonte antes de decidir","Excluir automaticamente","Trocar por zero","Duplicar o valor","Ignorar a unidade"]'::jsonb, 0),
    ('Análise de dados agrícolas', 3, 'Por que correlação não prova causa?',
      '["Outros fatores podem influenciar os dados","Todo gráfico é uma prova","A média elimina o erro","O campo não muda","A unidade é irrelevante"]'::jsonb, 0),
    ('Análise de dados agrícolas', 4, 'Qual conclusão é mais adequada?',
      '["Uma conclusão com método, limite e ação","Uma opinião sem dados","Uma afirmação baseada em uma linha","Um gráfico sem período","Uma comparação de unidades diferentes"]'::jsonb, 0),

    ('SIG aplicado ao agronegócio', 0, 'O que uma camada de SIG representa?',
      '["Um conjunto espacial com atributos","Uma planilha sem posição","Uma senha de acesso","Um vídeo","Uma unidade de custo"]'::jsonb, 0),
    ('SIG aplicado ao agronegócio', 1, 'Por que o sistema de coordenadas deve ser confirmado?',
      '["Para evitar deslocamento entre camadas","Para alterar o tipo de produto","Para aumentar o preço","Para remover a legenda","Para mudar a cultura"]'::jsonb, 0),
    ('SIG aplicado ao agronegócio', 2, 'Qual exemplo representa uma camada de linhas?',
      '["Estradas ou cursos d’água","Talhões completos","Pontos de coleta","Fotos sem posição","Tabelas de custo"]'::jsonb, 0),
    ('SIG aplicado ao agronegócio', 3, 'Para que serve um buffer?',
      '["Criar uma faixa ao redor de um elemento","Apagar uma camada","Alterar o datum","Calcular o custo do produto","Reduzir o mapa"]'::jsonb, 0),
    ('SIG aplicado ao agronegócio', 4, 'Quais elementos um mapa profissional deve conter?',
      '["Título, legenda, escala, norte e fonte","Somente uma cor","Somente o nome do arquivo","Somente a data","Somente o usuário"]'::jsonb, 0),

    ('Automação e máquinas inteligentes', 0, 'O que caracteriza a automação de uma máquina?',
      '["Sensores, controle e atuadores","Somente uma tela","Somente uma antena","Somente um banco de dados","Somente uma câmera"]'::jsonb, 0),
    ('Automação e máquinas inteligentes', 1, 'Qual é o papel do piloto automático?',
      '["Manter a trajetória usando posição e direção","Escolher o produto automaticamente","Eliminar toda calibração","Aumentar o custo","Substituir o operador"]'::jsonb, 0),
    ('Automação e máquinas inteligentes', 2, 'Por que o controle de aplicação precisa ser calibrado?',
      '["Para aplicar o volume esperado","Para aumentar a velocidade","Para remover a unidade","Para trocar o mapa","Para reduzir o número de sensores"]'::jsonb, 0),
    ('Automação e máquinas inteligentes', 3, 'O que a telemetria pode acompanhar?',
      '["Posição, velocidade, combustível e tarefa","Somente o preço do produto","Somente o nome da fazenda","Somente o clima","Somente a legenda"]'::jsonb, 0),
    ('Automação e máquinas inteligentes', 4, 'Por que manter retorno manual?',
      '["Para assumir o controle em uma falha","Para impedir o uso da máquina","Para eliminar o operador","Para aumentar o risco","Para usar qualquer configuração"]'::jsonb, 0),

    ('Gestão digital da propriedade rural', 0, 'O que um indicador precisa ter?',
      '["Fórmula, unidade, período e meta","Somente uma cor","Somente o nome do painel","Somente o usuário","Somente o mês"]'::jsonb, 0),
    ('Gestão digital da propriedade rural', 1, 'Qual é a função de uma rotina de dados?',
      '["Garantir registro, validação e revisão","Eliminar a equipe","Criar dados sem fonte","Misturar unidades","Esconder erros"]'::jsonb, 0),
    ('Gestão digital da propriedade rural', 2, 'Por que comparar planejado com realizado?',
      '["Para identificar desvios e corrigir decisões","Para aumentar o número de indicadores","Para substituir a reunião","Para apagar o orçamento","Para evitar o histórico"]'::jsonb, 0),
    ('Gestão digital da propriedade rural', 3, 'O que deve ser feito antes de integrar sistemas?',
      '["Definir padrões, unidades e fonte oficial","Usar qualquer formato","Excluir dados antigos","Compartilhar senhas","Desativar auditoria"]'::jsonb, 0),
    ('Gestão digital da propriedade rural', 4, 'Qual prática protege informações comerciais?',
      '["Perfis de acesso, cópia e contas individuais","Uma senha compartilhada","Grupo público aberto","Arquivo único sem backup","Acesso de ex-funcionários"]'::jsonb, 0)
)
insert into public.lesson_quiz_questions (lesson_id, position, prompt, options, correct_option)
select l.id, q.position, q.prompt, q.options, q.correct_option
from quiz_seed q
join public.courses c on c.title = q.course_title
join public.lessons l on l.course_id = c.id
where l.title like 'Material completo:%'
on conflict (lesson_id, position) do update
set prompt = excluded.prompt,
    options = excluded.options,
    correct_option = excluded.correct_option;
