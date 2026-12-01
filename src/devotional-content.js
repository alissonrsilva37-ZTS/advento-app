const dayStudies = [
  'A gratidão bíblica nasce de lembrar quem Deus é, não de fingir que tudo está bem. Paulo escreveu sobre alegria e gratidão em uma carta marcada por dificuldades; isso impede que transformemos esses versículos numa cobrança contra quem sofre. A memória da graça dá linguagem para agradecer sem negar a dor.',
  'A imagem de Deus concede dignidade antes de qualquer conquista. Gênesis fala de uma vocação compartilhada por toda a humanidade; Efésios acrescenta que a vida em Cristo nos prepara para boas obras. Identidade, portanto, é presente e também chamado: recebemos valor e somos convidados a cuidar do próximo.',
  'Tiago liga a escuta cuidadosa à prática da Palavra. Ouvir primeiro não significa concordar com tudo; significa dar espaço para compreender fatos, sentimentos e necessidades antes de responder. A sabedoria também reconhece que a ira humana pode distorcer a justiça que diz defender.',
  'Em 1 Coríntios 13, o amor aparece por ações observáveis: paciência, bondade, humildade e perseverança. Não é uma desculpa para tolerar abuso nem uma exigência de apagar limites. É uma disposição de buscar o bem sem manipular, cobrar perfeição ou usar o outro como instrumento.',
  'O perdão cristão enfrenta o mal com verdade, sem entregar a vingança o governo do coração. A reconciliação pode exigir arrependimento, reparação, tempo e proteção. Perdoar não obriga a retomar uma relação insegura; limites sábios podem ser parte do cuidado com a vida e com a justiça.',
  'A integridade une palavras e atitudes, inclusive quando não há plateia. A verdade bíblica não é licença para humilhar: ela deve caminhar com amor, responsabilidade e disposição para corrigir o próprio erro. Confiança se constrói com escolhas consistentes, e pode levar tempo para ser restaurada.',
  'A sabedoria bíblica considera mais do que o desejo imediato. Ela escuta a Palavra, busca conselhos confiáveis, examina consequências e pergunta quem será afetado pela decisão. Pedir orientação não elimina a responsabilidade pessoal; ajuda a exercê-la com humildade, informação e atenção ao bem comum.',
  'A Bíblia compara a fala cuidadosa a uma fonte de vida. Isso não pede silêncio diante da injustiça: pede palavras verdadeiras, proporcionais e dirigidas à construção do bem. Uma correção pode ser firme sem ser cruel; um elogio específico pode fortalecer alguém que se sente invisível.',
  'Jesus associa grandeza ao serviço e não ao prestígio. Servir não significa aceitar exploração ou assumir que uma pessoa deve resolver tudo sozinha. É perceber necessidades reais, usar capacidades com generosidade e também criar condições para que o cuidado seja compartilhado e respeite a dignidade de quem recebe.',
  'A coragem bíblica não é ausência de medo nem desejo de confronto. É fidelidade que continua agindo com prudência quando a pressão convida a abandonar o que é justo. Às vezes, coragem é falar; em outras, pedir ajuda, admitir limites ou recusar uma escolha que prejudicaria alguém.',
  'A esperança cristã está ligada ao caráter de Deus e à promessa de redenção, não à previsão de que tudo dará certo como desejamos. Ela permite lamentar e agir no presente, sem chamar sofrimento de bênção automática. Esperar também é buscar apoio e praticar o bem enquanto o futuro permanece incerto.',
  'A Bíblia trata recursos como responsabilidade, não como medida do valor humano. Planejamento, trabalho honesto, contentamento e generosidade se equilibram; nenhum deles autoriza desprezar quem enfrenta necessidade. Uma decisão financeira sábia considera compromissos, pessoas dependentes, consequências e oportunidades de compartilhar.',
  'Cuidar do corpo e da mente é reconhecer limites e valor, não perseguir um padrão impossível. Descanso, alimentação, movimento e apoio emocional podem ser atos de responsabilidade. A fé não substitui atendimento profissional quando necessário; pedir ajuda pode ser uma escolha corajosa e sábia.',
  'A influência das amizades é real, mas discernir não é rotular pessoas como descartáveis. Relações saudáveis permitem respeito, honestidade e limites; também nos chamam a ser influência para o bem. Quando uma amizade pressiona alguém a ferir a si ou a outros, buscar apoio é importante.',
  'Os profetas unem adoração a justiça concreta. Compaixão não é apenas sentir pena: é tratar pessoas com dignidade e questionar práticas que produzem exclusão. Ajudar exige escutar quem vive a necessidade, evitar promessas vazias e apoiar soluções que não exponham nem diminuam ninguém.',
  'A Bíblia valoriza a diligência, mas não confunde excelência com perfeccionismo ou excesso de trabalho. Estudo, profissão e tarefas comuns podem servir ao próximo quando feitos com honestidade e cuidado. Também é responsável reconhecer limites, pedir condições justas e descansar.',
  'As Escrituras apresentam famílias com conflitos, perdas e diferenças; não idealizam uma casa sem problemas. Compromisso saudável inclui cuidado, verdade, escuta e limites. Pertencer não significa tolerar violência. Quando há risco ou sofrimento persistente, procurar ajuda segura é compatível com a fé.',
  'A paz bíblica não é vencer uma discussão nem evitar todo desconforto. Reparar requer ouvir, reconhecer a própria contribuição, nomear danos com clareza e procurar uma solução justa. Nem todo conflito se resolve imediatamente; segurança e mediação podem ser necessárias.',
  'Contentamento é liberdade diante da comparação, não proibição de sonhar ou melhorar a vida. A publicidade e as redes podem transformar a aprovação em medida de valor. A gratidão ajuda a perceber o que já existe, enquanto a sabedoria permite planejar sem fazer do consumo uma promessa de identidade.',
  'A oração bíblica inclui adoração, confissão, gratidão, pedidos e lamento. Jesus ensina confiança, não uma fórmula para controlar resultados. Orar também pode nos tornar atentos à ação que nos cabe: pedir pão não elimina o trabalho, e pedir justiça não dispensa agir com responsabilidade.',
  'A Bíblia deve ser lida em contexto, considerando gênero, audiência e lugar de cada passagem na história da redenção. Um versículo isolado pode ser usado para justificar ideias que o texto não ensina. Ler com atenção, comparar passagens e conversar com pessoas maduras fortalece uma fé responsável.',
  'Humildade cristã não é negar dons nem aceitar humilhação. É reconhecer que somos aprendizes, que podemos errar e que precisamos uns dos outros. Receber correção com discernimento e também corrigir com respeito são práticas de maturidade, não sinais de fraqueza.',
  'A criação é apresentada como obra de Deus confiada ao cuidado humano. Essa responsabilidade se expressa em hábitos cotidianos, mas também em escolhas coletivas sobre recursos e comunidades. Cuidar do ambiente não é adorar a natureza; é tratar com respeito aquilo que não nos pertence em absoluto.',
  'As narrativas do nascimento de Jesus conectam promessa, história e resposta de fé. Maria não aparece como alguém que controla todos os acontecimentos; ela escuta, pergunta e confia. A esperança messiânica não é um enfeite de dezembro, mas parte da história bíblica de justiça e redenção.',
  'Emanuel, “Deus conosco”, anuncia proximidade divina em uma história humana concreta. A encarnação não transforma sofrimento em algo trivial; mostra que Deus não permanece distante da fragilidade humana. A comunidade cristã é chamada a refletir essa presença por meio de hospitalidade e cuidado.',
  'A graça exclui a ideia de que podemos comprar o amor de Deus com desempenho. Efésios mantém juntas salvação como presente e boas obras como caminho preparado: a obediência é resposta agradecida, não moeda de troca. Isso combate tanto o orgulho quanto o desânimo.',
  'A generosidade cristã responde ao que recebemos e preserva a dignidade de todos. Dar não concede controle sobre quem recebe, nem transforma a necessidade alheia em oportunidade de autopromoção. A ajuda responsável escuta, oferece escolhas e coopera com redes de cuidado confiáveis.',
  'Jesus oferece uma paz diferente da ausência de problemas. Ela orienta atitudes em meio a tensões, mas não exige esconder injustiças para manter aparência de harmonia. Reconciliação responsável combina verdade, justiça, limites e disponibilidade para reparar o que estiver ao nosso alcance.',
  'Os relatos do nascimento e o prólogo de João apontam para Jesus como centro da esperança cristã. A celebração pode incluir alegria e tradições, mas não depende de consumo nem de uma família perfeita. Adoração se torna visível quando a comunidade pratica amor, justiça, hospitalidade e fidelidade.',
];

const youthDayStudies = {
  criancas: [
    'Agradecer é lembrar das coisas boas e das pessoas que cuidam de nós, mesmo quando o dia é difícil. Deus também ouve quando contamos como nos sentimos.',
    'Deus fez você com valor. Você não precisa ser o melhor, o mais bonito ou famoso para ser amado. Cada pessoa importa e pode fazer o bem.',
    'Ouvir primeiro é um jeito de cuidar. Quando alguém falar, tente entender antes de responder. Se ficar bravo, respire e peça ajuda.',
    'Amar aparece nas atitudes: dividir, falar com carinho e ajudar. Você não precisa gostar de tudo para tratar alguém com respeito.',
    'Perdoar não quer dizer que o que aconteceu foi certo. Se alguém machucar ou assustar você, conte a um adulto de confiança. Você não precisa guardar isso sozinho.',
    'Dizer a verdade ajuda as pessoas a confiarem umas nas outras. Se errar, conte o que aconteceu e peça ajuda para consertar.',
    'Uma escolha sábia pensa no que pode acontecer depois. Você pode conversar com um adulto de confiança antes de decidir algo difícil.',
    'As palavras podem alegrar ou entristecer. Tente falar a verdade com gentileza e não fique calado se alguém precisar de ajuda.',
    'Jesus ensinou que ser importante não é mandar nos outros. É ajudar com alegria, sem esperar aplausos, e também aceitar ajuda quando precisar.',
    'Coragem não é não sentir medo. Às vezes é dizer a verdade, dizer “não” ou chamar um adulto quando algo não parece seguro.',
    'Esperança é confiar que Deus está perto mesmo quando algo dá errado. Você pode ficar triste e conversar com alguém enquanto espera.',
    'O dinheiro serve para comprar o que precisamos e também pode ser dividido. Ele não mostra quanto uma pessoa vale.',
    'Seu corpo e seus sentimentos merecem cuidado. Dormir, brincar, descansar e contar a um adulto quando algo dói são atitudes importantes.',
    'Amigos podem nos ajudar a fazer boas escolhas. Se alguém pedir que você machuque alguém ou guarde um segredo assustador, procure um adulto seguro.',
    'Deus quer que tratemos as pessoas com justiça e carinho. Podemos ajudar, ouvir e não rir de quem está passando por um momento difícil.',
    'Estudar e fazer tarefas com cuidado é uma forma de aprender e ajudar. Você também pode descansar e pedir ajuda quando algo estiver difícil.',
    'Toda família tem dias bons e dias complicados. Se alguém machucar ou assustar você, fale com um adulto seguro; você merece proteção.',
    'Num desentendimento, tente ouvir e contar como se sente sem machucar com palavras. Nem todo problema se resolve na mesma hora.',
    'Você pode gostar do que tem sem deixar de sonhar. Não precisa ter as mesmas coisas que seus amigos para ser especial.',
    'Orar é conversar com Deus: agradecer, pedir ajuda ou contar uma tristeza. Não é uma palavra mágica para conseguir tudo o que queremos.',
    'A Bíblia conta histórias sobre Deus e ensina como amar e fazer o bem. Leia com alguém e pergunte quando não entender uma parte.',
    'Ser humilde não é achar que você não vale nada. É aprender, admitir quando erra e escutar conselhos de pessoas que cuidam de você.',
    'Deus criou o mundo e nos pediu para cuidar dele. Economizar água, não jogar lixo no chão e tratar os animais com cuidado são bons começos.',
    'O nascimento de Jesus foi uma notícia de esperança. Maria confiou em Deus e podemos aprender com sua coragem para fazer perguntas e confiar.',
    '“Deus conosco” quer dizer que Deus se aproxima de nós. Podemos mostrar cuidado quando recebemos alguém com carinho e ajudamos quem precisa.',
    'Deus nos ama como um presente, não porque fazemos tudo perfeito. Quando erramos, podemos pedir perdão e tentar fazer o bem de novo.',
    'Ser generoso é dividir com carinho, sem fazer alguém passar vergonha. Podemos perguntar do que a pessoa precisa e respeitar sua resposta.',
    'A paz não quer dizer que nunca há problemas. Podemos falar a verdade com calma e pedir ajuda para resolver uma briga.',
    'No Natal celebramos Jesus. A festa não precisa ser perfeita nem ter muitos presentes; podemos demonstrar amor e alegria em família e com amigos.',
  ],
  'pre-adolescentes': [
    'Gratidão não apaga um dia ruim. Ela ajuda você a notar o que ainda faz bem e quem está ao seu lado, sem fingir que não está sofrendo.',
    'Seu valor não depende de notas, aparência ou curtidas. A Bíblia ensina que cada pessoa tem valor e pode usar seus dons para fazer o bem.',
    'Escutar antes de responder pode evitar uma briga. Tente entender o que a outra pessoa quis dizer e confira se não está supondo algo.',
    'Amor não é só gostar de alguém: aparece em respeito, paciência e atitudes. Também é possível colocar limites quando alguém não trata você bem.',
    'Perdoar não significa dizer que não houve dano nem confiar de imediato. Você pode buscar justiça, manter limites e pedir apoio de um adulto seguro.',
    'Integridade é fazer o que é certo mesmo sem receber elogios. Se cometer um erro, assumir a responsabilidade é o primeiro passo para reconstruir confiança.',
    'Uma escolha sábia considera o que você sabe, o que pode acontecer e quem pode ser afetado. Pedir conselho não tira sua autonomia.',
    'Uma mensagem pode ser verdadeira e ainda assim machucar. Pense no efeito das palavras e procure corrigir com respeito, sem esconder uma injustiça.',
    'Servir é perceber uma necessidade e ajudar sem transformar isso em competição. Você também não precisa resolver tudo sozinho nem aceitar ser usado.',
    'Coragem não é agir sem pensar. Pode ser discordar do grupo, pedir ajuda ou sair de uma situação que parece errada.',
    'Esperança não promete que tudo vai acontecer como você quer. Ela ajuda a continuar fazendo o bem e a buscar apoio enquanto o futuro é incerto.',
    'Dinheiro é uma ferramenta, não uma medida do seu valor. Planejar, poupar e dividir com responsabilidade são escolhas melhores do que comprar para impressionar.',
    'Cuidar de si inclui descanso, sono e conversar sobre o que sente. Fé não impede que você precise de ajuda de familiares ou profissionais.',
    'Amizades influenciam nossas escolhas, mas discernir não é descartar pessoas. Observe se há respeito e procure ajuda quando alguém pressiona você a correr riscos.',
    'Justiça também é ouvir quem está sendo deixado de lado. Antes de ajudar, pergunte do que a pessoa precisa e evite expô-la para ganhar aprovação.',
    'Fazer o melhor possível não significa nunca errar nem trabalhar sem parar. Organize suas tarefas, peça ajuda e respeite o tempo de descanso.',
    'Famílias podem ter conflitos e histórias diferentes. Pertencer não obriga você a aceitar violência; procure um adulto seguro se estiver com medo.',
    'Resolver um conflito não é provar que você venceu. Conte sua parte com honestidade, escute a outra pessoa e procure uma solução segura.',
    'Comparar sua vida com o que aparece nas redes pode fazer você esquecer o que já tem. Você pode querer crescer sem medir seu valor por isso.',
    'Orar é falar com Deus com sinceridade, inclusive sobre dúvidas e tristeza. Não é uma fórmula para controlar o que vai acontecer.',
    'Um versículo precisa ser lido com atenção ao que vem antes e depois. Perguntar e conversar com pessoas confiáveis ajuda a não entender tudo errado.',
    'Humildade é saber que você ainda está aprendendo, sem se diminuir. Aceitar uma correção justa pode ajudar você a crescer.',
    'Cuidar da criação aparece em pequenas escolhas, como evitar desperdício. Também podemos conversar em família sobre como cuidar melhor dos lugares onde vivemos.',
    'A história do nascimento de Jesus mostra que confiar em Deus pode incluir perguntas. Maria teve coragem e fez parte de uma história maior que ela.',
    '“Deus conosco” lembra que Deus não fica distante da vida real. A comunidade pode mostrar esse cuidado acolhendo pessoas e oferecendo ajuda.',
    'A graça quer dizer que o amor de Deus não é um prêmio por tirar nota máxima. Fazer o bem é uma resposta a esse amor, não uma forma de comprá-lo.',
    'Generosidade respeita quem recebe. Ajude sem publicar, pressionar ou decidir pela outra pessoa; pergunte o que seria útil.',
    'Paz não é fingir que está tudo bem. É enfrentar o problema com verdade, respeito e limites, procurando ajuda se a conversa não for segura.',
    'O Natal lembra que Jesus é o centro da celebração. Presentes e tradições podem ser legais, mas não definem o amor da família nem o sentido da data.',
  ],
  adolescentes: [
    'A gratidão cristã não exige positividade forçada. Ela permite reconhecer a dor e, ao mesmo tempo, perceber sinais de cuidado e motivos reais para agradecer.',
    'Sua identidade não precisa ser construída por aparência, desempenho ou aprovação digital. A fé afirma seu valor e também pergunta como você usará seus dons.',
    'Ouvir com atenção é mais do que esperar sua vez de falar. Separar o que foi dito do que você presumiu pode mudar o rumo de um conflito.',
    'O amor bíblico é uma prática de respeito, verdade e perseverança, não apenas uma emoção. Ele não justifica abuso nem exige que você abandone limites.',
    'Perdão não apaga consequências nem obriga reconciliação imediata. Segurança, responsabilização e apoio podem ser necessários antes de qualquer reaproximação.',
    'Integridade é coerência entre valores e escolhas, inclusive no ambiente digital. Admitir um erro e repará-lo pode ser mais corajoso do que proteger a própria imagem.',
    'Discernimento considera evidências, princípios, consequências e conselhos confiáveis. Uma decisão madura reconhece incertezas sem terceirizar toda a responsabilidade.',
    'Falar a verdade com cuidado não significa silenciar diante de injustiça. O desafio é denunciar o dano sem desumanizar pessoas nem espalhar informações sem verificar.',
    'Serviço cristão não é busca por visibilidade nem aceitação de exploração. É contribuir para necessidades reais e repartir o cuidado com responsabilidade.',
    'Coragem pode significar contrariar a pressão do grupo, pedir ajuda ou escolher não participar. A prudência faz parte da fidelidade, não é covardia.',
    'Esperança cristã não é prever um desfecho favorável. É confiar no caráter de Deus enquanto se lamenta, age no presente e busca apoio.',
    'O dinheiro pode ampliar escolhas, mas não define identidade. Planejamento e generosidade precisam considerar prioridades, limites e pessoas afetadas.',
    'Descanso e saúde mental não são recompensas por produtividade. Buscar cuidado profissional, quando necessário, pode caminhar junto com a fé.',
    'Uma amizade saudável admite discordância, consentimento e limites. Se a relação normaliza humilhação ou risco, reavaliar a situação e buscar apoio é legítimo.',
    'Justiça cristã exige mais do que boa intenção: pede escuta, dignidade e atenção às estruturas que excluem. Ajuda responsável não transforma sofrimento em conteúdo.',
    'Excelência é compromisso com honestidade e qualidade possível, não perfeccionismo. Estudo e trabalho importam, mas não justificam negligenciar saúde e descanso.',
    'Família pode oferecer vínculo e também ter conflitos sérios. Amor não exige encobrir violência; segurança e apoio confiável vêm primeiro.',
    'Pacificar não é vencer uma discussão nem preservar aparências. É reconhecer responsabilidades, nomear danos e buscar reparação com limites e mediação quando preciso.',
    'Contentamento resiste à lógica de que consumo e aprovação vão completar você. É possível desejar mudanças sem transformar comparação em medida de valor.',
    'A oração pode incluir perguntas, lamento e silêncio. Ela não controla Deus; pode orientar uma resposta responsável e abrir espaço para pedir ajuda.',
    'Ler a Bíblia em contexto evita usar versículos como slogans. Compare passagens, considere gênero e audiência e esteja disposto a rever uma interpretação.',
    'Humildade é reconhecer limites e aprender sem negar seus dons. Receber crítica com discernimento não significa aceitar humilhação ou abrir mão da consciência.',
    'Cuidar da criação conecta escolhas diárias a responsabilidades coletivas. A fé pode orientar consumo e participação comunitária sem transformar cuidado ambiental em superioridade moral.',
    'O nascimento de Jesus está ligado à esperança e à história bíblica, não apenas à estética natalina. A resposta de Maria mostra confiança que convive com perguntas.',
    '“Deus conosco” afirma a proximidade de Deus na história humana. A igreja é chamada a tornar essa presença perceptível por meio de hospitalidade e cuidado.',
    'A graça não se conquista por desempenho religioso ou moral. As boas obras são fruto de uma vida alcançada por Deus, não moeda para comprar aceitação.',
    'Generosidade responsável preserva escolha e privacidade. Antes de ajudar, escute; não use a necessidade de alguém para construir reputação.',
    'A paz de Cristo não pede silêncio para proteger uma aparência de harmonia. Reconciliação responsável envolve verdade, justiça, limites e reparação.',
    'Celebrar Jesus não depende de consumo nem de uma família ideal. O centro do Natal é Cristo, e a celebração ganha forma em amor, justiça e acolhimento.',
  ],
};

const audienceStudies = {
  adultos: (title) => [
    `A pergunta adulta não é apenas “o que sinto sobre ${title.toLowerCase()}?”, mas “que tipo de pessoa minhas decisões estão formando?”. A fé cristã oferece uma visão de Deus, da dignidade humana e do bem comum que alcança a rotina inteira. Isso inclui a maneira de dividir responsabilidades em casa, cumprir acordos no trabalho, tratar quem presta um serviço e participar da comunidade. A espiritualidade não fica separada da ética: oração e leitura bíblica devem aprofundar a honestidade, a justiça e a compaixão.`,
    `Na vida familiar, praticar essa verdade pode significar escutar sem presumir que já conhecemos a intenção do outro, reparar uma palavra que feriu ou repartir tarefas sem transformar cuidado em favor. No trabalho, pode significar dar crédito à contribuição alheia, recusar um atalho desonesto e respeitar limites de tempo. Na cidadania, significa avaliar como nossas escolhas afetam pessoas que têm menos voz. Não precisamos resolver tudo hoje; maturidade começa ao assumir com clareza a parte que nos cabe.`,
    `Uma decisão cristã responsável considera princípios bíblicos, fatos, consequências e conselhos de pessoas confiáveis. Ela não usa a Bíblia como frase de efeito para encerrar conversas nem chama preferência pessoal de mandamento divino. A graça nos permite reconhecer erros sem desespero e mudar de rumo sem fingir que não houve dano. Pergunte: quem é afetado por esta escolha, que reparação é possível e que prática concreta tornaria minha fé mais coerente amanhã?`,
  ].join('\n\n'),
  criancas: (title) => [
    `Imagine que, na hora do recreio, você vê alguém brincando sozinho. Você pode perguntar se quer brincar e escutar a resposta. Assim, “${title.toLowerCase()}” vira uma atitude de verdade. A Bíblia conta histórias que nos ajudam a aprender sobre Deus e sobre como cuidar das pessoas. Pense: quem precisava de ajuda? Como você acha que essa pessoa se sentiu?`,
    `Deus ama cada pessoa. Por isso, ninguém deve ser deixado de lado ou machucado. Você pode falar a verdade, dividir, esperar sua vez e pedir desculpas quando errar. Se algo deixar você com medo ou parecer perigoso, conte para um adulto de confiança. Ser corajoso não é fazer tudo sozinho: muitas vezes é pedir ajuda. E pode perguntar quando não entender uma parte da Bíblia.`,
    `Depois de ouvir a história, escolha uma parte para contar ou desenhar. O que aconteceu? Quem foi gentil? O que você faria nessa situação? Você pode praticar o que aprendeu em casa, na escola ou com um amigo. Não precisa ganhar prêmio nem fazer tudo perfeito. Se errar, conte a verdade e peça ajuda para tentar consertar. Deus nos ensina com paciência, uma escolha de cada vez.`,
  ].join('\n\n'),
  'pre-adolescentes': (title) => [
    `Nessa fase, sentimentos fortes e a vontade de pertencer podem tornar ${title.toLowerCase()} mais complicado do que parece. Talvez você saiba o que considera certo, mas tenha receio de perder uma amizade, ser zoado ou ficar de fora. A Bíblia não trata pessoas como robôs sem emoções: ela nos ensina a reconhecer o que sentimos e a escolher o que fazer com isso. Sentir raiva, vergonha ou medo não define seu caráter; suas próximas decisões importam.`,
    `Antes de agir, experimente uma pausa: dê nome ao sentimento, pense no que aconteceu de fato e imagine as consequências de cada opção. Pergunte se a escolha respeita você e as outras pessoas. Um amigo confiável, familiar ou educador pode ajudar a enxergar o que ficou difícil de perceber sozinho. Pedir conselho não tira sua autonomia; oferece mais informação. Se alguém pressiona você a guardar um segredo que causa medo ou a fazer algo arriscado, procure um adulto seguro.`,
    `A fé não promete que todos vão gostar das suas escolhas, mas oferece princípios para não entregar sua consciência à pressão do grupo. Você pode discordar sem humilhar, estabelecer limites sem atacar e mudar de ideia quando aprende algo novo. Pense em uma situação recente: o que você sentiu, que opções tinha e qual delas aproximaria sua atitude da pessoa que deseja ser? Pequenos passos repetidos formam hábitos, e hábitos ajudam a construir confiança em si e nos outros.`,
  ].join('\n\n'),
  adolescentes: (title) => [
    `Levar ${title.toLowerCase()} a sério não exige desligar o pensamento crítico. A fé cristã pode ser examinada com honestidade: que visão de pessoa está por trás de uma tendência, quem se beneficia de determinada escolha e quem pode ser prejudicado? A Bíblia não responde mecanicamente a todo dilema moderno, mas oferece fundamentos — dignidade, verdade, justiça, misericórdia e amor ao próximo — que ajudam a avaliar caminhos sem reduzir a vida a slogans.`,
    `Considere a pressão de grupo, a exposição nas redes e os relacionamentos: uma decisão pode parecer inofensiva no momento e ainda assim afetar a privacidade, a autoestima ou a segurança de alguém. Pergunte se há consentimento, honestidade e respeito; procure fontes confiáveis antes de compartilhar uma afirmação; não confunda popularidade com caráter. Convicção não é agressividade: é explicar por que você escolhe certo caminho e continuar aberto a ouvir argumentos e corrigir erros.`,
    `A autonomia cresce junto com responsabilidade. Você pode conversar com adultos de confiança sem abrir mão de pensar por si, especialmente quando um dilema envolve saúde, violência, abuso ou risco. Nesses casos, segurança e apoio vêm primeiro. Em situações comuns, faça um pequeno plano: nomeie o conflito, identifique os valores envolvidos, consulte alguém sábio e escolha uma ação que não desumanize ninguém. A maturidade cristã aparece não em ter resposta pronta para tudo, mas em buscar a verdade e assumir as consequências com humildade.`,
  ].join('\n\n'),
};

const applicationStudies = {
  adultos: (title, activity) => `Leve o tema para uma decisão real, sem tentar mudar todas as áreas de uma vez. Escolha um contexto — casa, trabalho ou comunidade — e identifique uma ação observável ligada a ${title.toLowerCase()}. A missão sugerida é: ${activity} Depois, avalie o resultado com honestidade. O objetivo não é provar que você é perfeito, mas praticar responsabilidade, reparar quando necessário e manter o compromisso além do entusiasmo de hoje.`,
  criancas: (title, activity) => `Escolha uma atitude pequena e segura para praticar “${title.toLowerCase()}”. Converse com um adulto sobre a missão: ${activity} Se outra pessoa participar, pergunte primeiro e respeite a resposta. Você pode desenhar o que aprendeu e contar para alguém. Não precisa fazer tudo perfeito para aprender.`,
  'pre-adolescentes': (title, activity) => `Escolha uma situação real dos próximos dias em que ${title.toLowerCase()} possa orientar sua resposta. Pense antes no obstáculo provável — vergonha, pressa, irritação ou pressão dos amigos — e prepare uma frase ou atitude concreta. A missão é: ${activity} Depois, observe o que sentiu e o que faria diferente. Refletir sem se atacar ajuda a transformar uma experiência em aprendizado.`,
  adolescentes: (title, activity) => `Conecte ${title.toLowerCase()} a um dilema concreto, não a uma resposta pronta. Escreva quais pessoas são afetadas, quais valores entram em tensão e que informação ainda falta. A missão é: ${activity} Se houver risco ou dano, procure apoio confiável. Ao final, avalie se sua decisão foi coerente, respeitou limites e deixou espaço para corrigir o rumo quando surgirem novos fatos.`,
};

const closingStudies = {
  adultos: (title) => `Para continuar depois desta leitura, transforme “${title}” em um compromisso verificável para esta semana. Defina quando e onde vai agir, e considere quem pode caminhar ao seu lado. Se a prática revelar um erro ou uma consequência inesperada, não esconda o fato: escute quem foi afetado, procure reparar o que for possível e ajuste o plano. Perseverança cristã não é insistir num método que falhou; é permanecer fiel ao bem com humildade, coragem e disposição para aprender.`,
  criancas: (title) => `Para lembrar de “${title}”, escolha uma palavra e faça um desenho. Conte a alguém o que aprendeu. Se algo não der certo, peça ajuda e tente de novo. Não faça nada perigoso e conte a um adulto de confiança se um segredo deixar você com medo. Aprendemos sobre Deus quando cuidamos uns dos outros.`,
  'pre-adolescentes': (title) => `Depois de agir, faça uma revisão sem se comparar com outras pessoas: o que funcionou, o que foi difícil e que apoio teria ajudado? Escreva uma frase que gostaria de lembrar na próxima situação ligada a “${title}”. Você não precisa resolver conflitos sozinho nem acertar sempre. Se algo ultrapassar seus limites ou envolver risco, procure um adulto confiável. Coragem inclui pedir ajuda. Cada tentativa honesta pode ensinar algo importante sobre suas emoções, seus valores e a maneira como quer tratar os outros.`,
  adolescentes: (title) => `Ao final, registre não só a decisão, mas também as razões que a sustentam. Que princípio bíblico orientou você? Que argumento contrário merece ser ouvido com seriedade? Essa revisão não enfraquece sua fé: ajuda a distinguir convicção de impulso. Para “${title}”, estabeleça um próximo passo possível, uma pessoa segura com quem conversar e um limite que proteja a dignidade de todos. Se novos fatos aparecerem, reavalie com honestidade. Convicções maduras permanecem abertas à verdade e assumem responsabilidade por seus efeitos.`,
};

const guidedReflectionStudies = (audience, title, reference, activity) => {
  const audienceIntros = {
    adultos: `Reserve alguns minutos sem pressa para aproximar “${title}” de uma situação real da sua semana. Não procure uma resposta que pareça impressionante; procure uma resposta honesta. Leia ${reference} em sua Bíblia e observe o que o texto diz antes de decidir o que ele significa para você. Se possível, anote uma frase que chamou sua atenção e outra que despertou uma pergunta. A fé amadurece quando podemos apresentar diante de Deus tanto nossas convicções quanto nossas dúvidas, sem transformar a leitura em uma justificativa automática para aquilo que já queríamos fazer.`,
    criancas: `Vamos descobrir juntos o que “${title}” pode ensinar. Leia ${reference} com um adulto de confiança, ou peça que alguém leia para você. Escute com calma e imagine a cena: quem aparece, o que acontece e como as pessoas podem estar se sentindo? Você pode fazer perguntas; aprender não é saber tudo de primeira. Se uma parte parecer difícil, conversem sobre ela sem medo. Deus nos ensina com paciência, e os adultos também podem aprender quando escutam as crianças. Escolha uma palavra da leitura para guardar na memória e conte por que ela chamou sua atenção.`,
    'pre-adolescentes': `Separe um momento para pensar com honestidade sobre “${title}” e sobre o que você está vivendo. Leia ${reference} com atenção: que situação aparece, que escolha é feita e quais consequências você percebe? Não é preciso fingir que já tem uma resposta pronta. Anote uma pergunta que gostaria de explorar e converse com alguém confiável se o texto ou a situação trouxer confusão. A Bíblia não precisa ser usada para encerrar uma conversa; ela pode ajudar você a enxergar valores, responsabilidades e possibilidades com mais cuidado.`,
    adolescentes: `Leia ${reference} com atenção e encare “${title}” como uma questão que merece reflexão, não uma frase pronta. Observe o contexto, quem está falando, a quem e qual problema ou esperança está em jogo. Pergunte que interpretação é sustentada pelo texto e quais conclusões seriam apenas suposições suas. Registrar dúvidas não enfraquece a fé; ajuda a buscar respostas responsáveis. Se consultar outras fontes ou pessoas, considere se elas são confiáveis e se levam a sério tanto o contexto bíblico quanto a dignidade das pessoas afetadas.`,
  };
  const audienceStudies = {
    adultos: [
      `Observe como “${title}” se relaciona com uma escolha que você realmente precisa fazer, não apenas com uma ideia que aprova. Leia ${reference} considerando o contexto e pergunte que princípio orienta a passagem. Depois, separe o que sabe do que está supondo. Essa pausa pode revelar interesses, responsabilidades ou pessoas que sua primeira leitura deixou de lado. A maturidade cristã não exige uma resposta imediata; exige disposição para buscar a verdade, ouvir quem será afetado e admitir quando os próprios motivos precisam ser examinados.`,
      `Traga a reflexão para um espaço concreto: uma conversa em casa, uma decisão no trabalho ou uma responsabilidade na comunidade. Quem tem menos voz nessa situação? Que compromisso já foi assumido? A missão de hoje — ${activity} — pode ser um começo, desde que respeite os limites e as condições reais das pessoas envolvidas. Boas intenções não substituem consentimento, preparo ou divisão justa do cuidado. Se a ação depender de outra pessoa, converse antes em vez de decidir por ela.`,
      `Compare duas respostas possíveis e avalie não só o resultado esperado, mas também os meios usados. A escolha protege a dignidade de todos? Há algum dano que precisa ser reconhecido ou reparado? Uma convicção bíblica não deve servir para encerrar o diálogo nem para esconder consequências. Quando houver conflito entre valores, procure conselho de pessoas confiáveis e considere os fatos disponíveis. Responsabilidade cristã combina firmeza e humildade: agir com clareza e continuar disposto a corrigir o rumo.`,
      `Defina um próximo passo pequeno, um prazo e uma forma de perceber se ele ajudou. Se não funcionar, investigue o que faltou em vez de concluir que todo esforço foi inútil. Ao orar, você pode agradecer, lamentar, pedir sabedoria ou apresentar uma necessidade sem tentar controlar a resposta de Deus. Retome “${title}” no fim da semana: que efeito sua atitude teve, o que aprendeu com as pessoas envolvidas e que reparação ou continuidade ainda é necessária?`,
      `Considere também se sua rotina permite manter essa escolha sem transformar cuidado em sobrecarga. Que responsabilidade pode ser compartilhada? Que limite precisa ser comunicado com respeito? Às vezes, a resposta fiel não é fazer mais, mas interromper um hábito injusto, reconhecer uma limitação ou encaminhar alguém para apoio adequado. Se sua decisão envolve outras pessoas, não suponha que saiba o que é melhor para elas: pergunte, escute e aceite que podem ter prioridades diferentes. Uma prática cristã consistente combina intenção, conhecimento e atenção aos resultados. Registre o que ainda precisa esclarecer e volte ao texto bíblico antes de concluir.`,
    ],
    criancas: [
      `Leia ${reference} com alguém que cuide de você. Pense na história como se estivesse assistindo a uma cena: quem está lá? O que aconteceu? Como cada pessoa pode estar se sentindo? Hoje vamos aprender sobre “${title}”. Você pode perguntar quando não entender uma palavra. Não precisa adivinhar nem responder tudo certo. Escolha uma parte de que gostou e conte para o adulto o que ela fez você pensar.`,
      `Agora lembre de um momento parecido em casa, na escola ou na hora de brincar. O que aconteceu? Alguém precisava de ajuda, de uma palavra gentil ou de espaço? Você pode sentir alegria, raiva ou tristeza; todos esses sentimentos podem ser conversados. O importante é escolher uma atitude que não machuque você nem outra pessoa. Se algo assustar você, pare e conte logo para um adulto de confiança.`,
      `Sua missão é: ${activity} Faça isso com calma e peça ajuda se precisar. Se a missão envolver outra pessoa, pergunte primeiro e respeite a resposta dela. Você não precisa fazer algo perigoso nem dar coisas que não são suas. Às vezes, ajudar é dividir um brinquedo, ouvir um amigo ou chamar um adulto. Uma atitude pequena também pode mostrar carinho.`,
      `Para lembrar do que aprendeu, desenhe uma cena ou escolha uma palavra sobre “${title}”. Conte o desenho a alguém da família e diga qual atitude gostaria de tentar. Se não der certo de primeira, você pode pedir ajuda e tentar novamente. Na oração, agradeça por algo bom ou conte a Deus como está se sentindo. Deus nos ensina com paciência; você não precisa ser perfeito.`,
      `Pense em quem pode ajudar você a praticar essa ideia. Talvez seja alguém da família, um professor ou um amigo gentil. Conte o que gostaria de fazer e escute o conselho dessa pessoa. Se alguém disser que não quer participar de uma brincadeira ou de uma atividade, respeite. Se você ficar triste, bravo ou preocupado, fale sobre isso em vez de guardar sozinho. Você pode tentar de novo amanhã. Cada dia traz uma nova chance para aprender, cuidar dos outros e descobrir mais sobre Deus. Qual foi a parte mais importante da história de hoje?`,
      `Depois de conversar sobre a leitura, escolha uma coisa para praticar hoje. Pode ser ajudar a guardar algo, dividir um material ou chamar alguém para brincar. Conte a um adulto o que escolheu e peça ajuda se não souber como começar. Quando terminar, pense: como você se sentiu? Como a outra pessoa pode ter se sentido? Não é preciso receber elogios para fazer o bem. Se a outra pessoa não quiser participar, respeite e escolha outra maneira de aprender. Amanhã você pode lembrar dessa experiência e contar o que descobriu. Deus fica feliz quando aprendemos com amor, cuidado e sinceridade.`,
    ],
    'pre-adolescentes': [
      `Leia ${reference} pensando no tema “${title}”. O que acontece no texto e o que você percebe sobre as escolhas das pessoas? Depois, ligue a ideia a uma situação de escola, amizade ou família. Talvez você saiba o que gostaria de fazer, mas tenha receio da reação do grupo. Escreva o que aconteceu de fato e o que está imaginando que pode acontecer. Separar essas duas coisas ajuda a decidir sem deixar que o medo escolha por você.`,
      `Pense em duas respostas possíveis para essa situação. O que cada uma pode causar amanhã, não só agora? Você consegue respeitar a si mesmo e às outras pessoas ao mesmo tempo? Às vezes, a melhor escolha é conversar; em outras, é dizer “não”, sair de perto ou procurar um adulto confiável. Não precisa resolver sozinho algo que envolva ameaça, segredo assustador ou risco. Pedir apoio é uma atitude corajosa.`,
      `A missão de hoje é: ${activity} Escolha um momento específico para tentar e pense no que pode atrapalhar — pressa, vergonha, irritação ou pressão dos amigos. Prepare uma frase simples para esse momento. Se o plano não funcionar, não se xingue: observe o que aconteceu e escolha outro caminho mais seguro. O objetivo é aprender e praticar, não provar que você nunca erra.`,
      `Depois, faça uma revisão rápida: o que você sentiu antes e depois? Sua escolha combinou com o tipo de pessoa que deseja ser? Que conselho ajudou, e que pergunta ainda ficou? Você pode escrever uma frase para lembrar na próxima vez e conversar com alguém em quem confia. Ore com suas próprias palavras, inclusive se estiver confuso. Crescer na fé também é aprender a pensar, mudar de ideia e recomeçar.`,
      `Pense também em como as escolhas dos outros entram nessa situação. Você pode explicar o que acredita sem ridicularizar quem discorda? Existe uma maneira de reparar se suas palavras ou atitudes magoaram alguém? Não precisa resolver tudo no mesmo dia. Faça uma lista curta: o que depende de você, que ajuda seria útil e qual limite não deve ser ultrapassado. Se perceber que a situação envolve risco ou pressão para esconder algo, fale com um adulto seguro. Ser responsável inclui saber quando uma tarefa é grande demais para enfrentar sozinho.`,
    ],
    adolescentes: [
      `Leia ${reference} em contexto e observe como “${title}” dialoga com as pressões que você vive. Que ideia a passagem realmente sustenta? O que seria uma conclusão sua, não do texto? Relacione isso a uma situação concreta — uma conversa, uma escolha nas redes ou uma expectativa sobre o futuro. Identifique os valores em tensão e quais informações ainda faltam. A fé não pede que você desligue o senso crítico; pede que procure a verdade com responsabilidade.`,
      `Considere quem ganha poder ou fica vulnerável em cada resposta possível. Há consentimento, honestidade e respeito à privacidade? O grupo ou a rede está influenciando sua avaliação? Uma escolha popular ainda pode causar dano; uma escolha difícil não se torna correta só por ser impopular. Se a situação envolver saúde, violência, abuso ou risco, priorize segurança e procure apoio confiável. Não é necessário expor tudo publicamente para levar um problema a sério.`,
      `A missão é: ${activity} Antes de agir, defina o que está sob seu controle e que limite precisa manter. Verifique se a ação é coerente com seus valores e se não transfere o custo da sua decisão para alguém com menos poder. Se perceber que causou dano, assumir responsabilidade inclui ouvir, reparar o que for possível e aceitar que confiança pode levar tempo para ser reconstruída.`,
      `Ao terminar, registre sua decisão e as razões que a sustentam. Que princípio bíblico orientou você? Que argumento contrário merece consideração? Que fato poderia fazer você rever a conclusão? Essa revisão não elimina convicções; ajuda a distingui-las de impulsos e da pressão por aprovação. Faça uma oração honesta e escolha um próximo passo realista. Maturidade cristã aparece na busca contínua pela verdade, no cuidado com as pessoas e na responsabilidade pelas consequências.`,
      `Observe ainda como o ambiente influencia sua leitura do problema: expectativas familiares, cultura digital, recursos disponíveis e relações de poder podem limitar as opções de alguém. Nomear esses fatores não elimina a responsabilidade pessoal, mas impede explicações simplistas que culpam apenas quem sofre o dano. Se uma conversa for necessária, escolha um contexto seguro e escute antes de propor soluções. Se não houver segurança, procure apoio apropriado em vez de insistir numa reconciliação imediata. Ao rever sua resposta, pergunte se ela preserva a dignidade de todas as pessoas e se você aceitaria prestar contas pelos mesmos critérios.`,
    ],
  };

  return [audienceIntros[audience], ...audienceStudies[audience]];
};

const quizPrompts = {
  adultos: {
    true: (title) => `A mensagem “${title}” deve influenciar decisões e responsabilidades concretas, não apenas sentimentos.`,
    false: (title) => `Para viver “${title}”, boas intenções bastam; consequências e necessidades das outras pessoas não precisam ser consideradas.`,
  },
  criancas: {
    true: (title) => `Posso praticar “${title}” com uma atitude pequena e bondosa hoje.`,
    false: (title) => `“${title}” só conta quando alguém me vê e me dá um prêmio.`,
  },
  'pre-adolescentes': {
    true: (title) => `Pensar no que sinto e nas consequências pode me ajudar a viver “${title}”.`,
    false: (title) => `Se meus amigos me pressionam, não sou responsável por nenhuma escolha ligada a “${title}”.`,
  },
  adolescentes: {
    true: (title) => `Posso avaliar “${title}” com convicção cristã, pensamento crítico e respeito por quem discorda.`,
    false: (title) => `Uma convicção cristã significa que nunca preciso fazer perguntas ou rever uma decisão sobre “${title}”.`,
  },
};

const quizExplanations = {
  adultos: {
    true: (reflection) => `Verdadeiro. ${reflection} A fé se torna visível em escolhas, relações e responsabilidades; intenção sem prática não basta.`,
    false: () => 'Falso. Boa intenção não apaga efeitos reais. A sabedoria cristã considera pessoas afetadas, consequências e a possibilidade de reparar danos.',
  },
  criancas: {
    true: () => 'Verdadeiro. Uma atitude pequena também pode mostrar amor e cuidado. Não é preciso esperar uma ocasião especial.',
    false: () => 'Falso. Fazer o bem não depende de aplauso ou prêmio. O importante é tratar as pessoas com respeito e pedir ajuda quando precisar.',
  },
  'pre-adolescentes': {
    true: () => 'Verdadeiro. Reconhecer emoções e pensar antes de agir ajuda você a escolher com mais liberdade e cuidado.',
    false: () => 'Falso. A pressão dos amigos é difícil, mas você continua podendo pausar, dizer não e buscar apoio de alguém confiável.',
  },
  adolescentes: {
    true: () => 'Verdadeiro. Convicções firmes podem conviver com perguntas honestas, escuta e revisão quando aparecem novos fatos.',
    false: () => 'Falso. Pensar criticamente não é abandonar a fé. Perguntas e correção responsável podem aprofundar uma convicção.',
  },
};

const reflectionPrompts = {
  adultos: (title) => `Em que decisão concreta, em casa, no trabalho ou na comunidade, “${title}” desafia sua prática? Qual próximo passo está ao seu alcance?`,
  criancas: (title) => `O que “${title}” faz você lembrar? Conte uma situação em que pode praticar isso ou desenhe sua ideia.`,
  'pre-adolescentes': (title) => `Que emoção ou pressão pode dificultar “${title}” para você? O que poderia ajudar na próxima vez?`,
  adolescentes: (title) => `Que dilema real ligado a “${title}” exige equilibrar convicção, respeito e responsabilidade? Que informação ou apoio lhe falta?`,
};

const openingReflections = {
  adultos: (title) => `O tema “${title}” nos chama a aproximar fé e escolhas. Observe não apenas o que você acredita, mas como isso aparece nas relações, nos compromissos e nas decisões da semana. A reflexão não exige negar as dificuldades; convida a responder com honestidade, sabedoria e cuidado com quem é afetado.`,
  criancas: (title) => `Hoje vamos aprender sobre “${title}”. Pense em uma situação de casa, da escola ou da brincadeira em que essa ideia pode ajudar. Você não precisa saber tudo nem fazer tudo perfeito: pode conversar com um adulto e experimentar uma atitude pequena e bondosa.`,
  'pre-adolescentes': (title) => `O tema “${title}” pode ficar mais difícil quando há pressa, sentimentos fortes ou pressão dos amigos. Pense em uma situação recente e no que você gostaria de fazer diferente. A Bíblia pode ajudar você a considerar suas escolhas sem fingir que suas emoções não existem.`,
  adolescentes: (title) => `“${title}” merece mais do que uma resposta automática. Considere como esse tema se relaciona com suas convicções, suas relações e as pressões ao redor. A reflexão cristã permite perguntas honestas e chama você a avaliar consequências, respeitar a dignidade das pessoas e assumir responsabilidade.`,
};

const reflectionItems = {
  adultos: (title) => [
    `Quero levar “${title}” para uma decisão concreta.`,
    'Vou considerar quem pode ser afetado pelas minhas escolhas.',
    'Estou disposto a reconhecer um erro e reparar o que for possível.',
    'Vou buscar conselho confiável antes de agir, se precisar.',
  ],
  criancas: (title) => [
    `Quero praticar “${title}” com uma atitude bondosa.`,
    'Vou escutar antes de responder.',
    'Vou pedir ajuda a um adulto de confiança quando precisar.',
    'Vou contar para alguém o que aprendi.',
  ],
  'pre-adolescentes': (title) => [
    `Quero lembrar de “${title}” quando fizer uma escolha.`,
    'Vou pensar no que sinto antes de agir.',
    'Vou respeitar meus limites e os das outras pessoas.',
    'Vou conversar com alguém confiável se a situação ficar difícil.',
  ],
  adolescentes: (title) => [
    `Quero avaliar “${title}” com honestidade e pensamento crítico.`,
    'Vou considerar os efeitos da minha escolha sobre outras pessoas.',
    'Vou respeitar limites, consentimento e dignidade.',
    'Vou rever minha decisão se surgirem fatos novos.',
  ],
};

export function createDevotionalContent(devotional, audience) {
  const audienceData = devotional.audiences.find((item) => item.id === audience);
  const note = audience === 'adultos'
    ? dayStudies[devotional.day - 1]
    : youthDayStudies[audience]?.[devotional.day - 1];
  if (!audienceData || !note) {
    throw new Error(`Conteúdo devocional ausente para o dia ${devotional.day} e faixa ${audience}.`);
  }

  const reading = [
    openingReflections[audience](devotional.title),
    note,
    audienceStudies[audience](devotional.title),
    applicationStudies[audience](devotional.title, audienceData.activity),
    closingStudies[audience](devotional.title),
    ...guidedReflectionStudies(audience, devotional.title, devotional.reference, audienceData.activity),
  ];
  const wordCount = reading.join(' ').trim().split(/\s+/).length;
  const quiz = [
    { correct: true, statement: quizPrompts[audience].true(devotional.title), explanation: quizExplanations[audience].true(devotional.reflection) },
    { correct: false, statement: quizPrompts[audience].false(devotional.title), explanation: quizExplanations[audience].false() },
  ];

  return {
    reading,
    wordCount,
    estimatedMinutes: Math.ceil(wordCount / 130),
    quiz,
    openingReflection: openingReflections[audience](devotional.title),
    reflectionPrompt: reflectionPrompts[audience](devotional.title),
    reflectionItems: audience === 'criancas' ? [] : reflectionItems[audience](devotional.title),
  };
}
