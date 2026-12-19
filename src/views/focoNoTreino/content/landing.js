/**
 * Toda a copy da landing /foco-no-treino vive aqui, como dado puro.
 * A view não tem string fixa: trocar o criativo de uma campanha é editar
 * este arquivo, sem tocar em template. Mesmo padrão de
 * src/views/privacy/content/focoNoTreino.js
 */

export const STORES = {
    appStore: 'https://apps.apple.com/app/id6804482665',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.remolli.workout'
}

export default {
    meta: {
        documentTitle: 'Foco no Treino: app de musculação grátis e offline',
        htmlLang: 'pt-BR'
    },

    brand: {
        name: 'Foco no Treino',
        company: 'Remolli Tech'
    },

    hero: {
        eyebrow: 'App de musculação e cárdio',
        title: ['Abra e já saiba'],
        titleAccent: 'o que treinar hoje.',
        subtitle: 'Sua ficha de musculação no celular: a semana montada em 1 minuto, cada série marcada com um toque e os recordes anotados sozinhos. Aparelho ocupado? O app sugere outro na hora.',
        badges: ['Grátis', 'Sem cadastro', 'Funciona sem internet', 'iPhone e Android'],
        image: 'inicio',
        alt: 'Tela inicial do Foco no Treino: o treino de hoje com o botão Iniciar treino, a semana, o progresso e as missões'
    },

    stats: [
        { value: 98, suffix: '', label: 'exercícios e alongamentos com demonstração' },
        { value: 5, suffix: '', label: 'modalidades de cárdio' },
        { value: 4, suffix: '', label: 'semanas de programa guiado' },
        { value: 0, suffix: '', label: 'cadastros para começar' }
    ],

    simulator: {
        kicker: 'Experimente agora',
        title: 'Sinta o app antes de baixar',
        subtitle: 'É assim que você registra o treino no Foco no Treino. Marque as três séries e veja o que acontece.',
        hint: 'Toque em “Marcar série 1 como feita”'
    },

    /**
     * Cada pilar mostra uma tela do app. `component` = tela reconstruída e
     * interativa (ver components/), `image` = captura em assets. Os interativos
     * substituíram as capturas antigas, que mostravam a sequência diária.
     */
    pillars: [
        {
            kicker: 'Começando do zero',
            title: 'Seu treino pronto em 1 minuto',
            text: 'Três respostas e o app monta a semana: quais dias treinar, os exercícios, as séries e o descanso. Nunca fez o exercício? A carga vem sugerida pelo seu corpo e nível. Teste aqui.',
            component: 'plan',
            accent: '#00E676'
        },
        {
            kicker: 'Novo · Academia cheia',
            title: 'Aparelho ocupado? Troque na hora',
            text: 'Toque em “Trocar exercício” e escolha outro que trabalha o mesmo músculo, com foto e passo a passo. Vale só para hoje: sua ficha continua igual, e as séries já feitas ficam guardadas. Grátis.',
            image: 'trocar-exercicio',
            alt: 'Lista de exercícios que substituem o supino reto, com opções de halteres, máquina e peso do corpo',
            accent: '#00E676'
        },
        {
            kicker: 'Novo · Corrida, caminhada e bicicleta',
            title: 'Corra e pedale no mapa, sem internet',
            text: 'O GPS do celular desenha seu trajeto enquanto você vê distância, velocidade e calorias. No fim, velocidade máxima, piques e o tempo de cada quilômetro. Pode bloquear a tela e guardar no bolso, e dá para salvar o mapa da sua região para ver as ruas sem sinal. O trajeto fica só no seu aparelho. Grátis.',
            image: 'corrida',
            alt: 'Corrida em andamento no Foco no Treino: trajeto desenhado no mapa de um parque, com tempo, distância, velocidade, calorias e piques',
            accent: '#4FC3F7'
        },
        {
            kicker: 'Constância',
            title: 'Descansar não quebra sua sequência',
            text: 'A sequência conta semanas com a meta cumprida, não dias seguidos — treinar 3x por semana já vale. Sumiu por uma semana? O app te recebe de volta com um treino mais leve, sem culpa.',
            component: 'streak',
            accent: '#FF8A3D'
        },
        {
            kicker: 'Para quem já treina · PRO',
            title: 'O app diz quando subir a carga',
            text: 'Progressão inteligente a cada treino: mesma carga e mais uma repetição, ou carga maior quando você fecha a faixa. Parou de evoluir? Ele avisa qual exercício travou e prepara uma semana mais leve. E mostra quantas séries cada músculo recebeu na semana.',
            component: 'progression',
            accent: '#FFC94D'
        },
        {
            kicker: 'Progresso',
            title: 'Recordes que se anotam sozinhos',
            text: 'Carga máxima, 1RM estimado e volume detectados a cada treino. Com resumo, medidas, fotos e mapa dos músculos na mesma tela, em quatro abas. Grátis.',
            image: 'progresso-recordes',
            alt: 'Painel de recordes pessoais do Foco no Treino, com 1RM estimado e volume por exercício',
            accent: '#FFC94D'
        },
        {
            kicker: 'Pela saúde',
            title: 'Aquecer, alongar e se mexer',
            text: 'Aquecimento guiado antes do treino, alongamento depois e mobilidade de 5 minutos nos dias de descanso, com foto e cronômetro. O objetivo "Saúde e disposição" monta força leve, sem impacto e sem barra livre, com caminhada nos outros dias. Tudo grátis.',
            component: 'warmup',
            accent: '#4DB6AC'
        },
        {
            kicker: 'Caloria de verdade',
            title: 'Quanto você gastou de verdade?',
            text: 'Esteira, caminhada, corrida, bike e escada calculadas pelo seu peso, altura, idade e sexo — com as mesmas equações que rodam no app. Mexa nos valores e veja o número mudar.',
            component: 'cardio',
            accent: '#FF8A3D'
        },
        {
            kicker: 'Relógio',
            title: 'O que seu relógio sabe, o app usa',
            text: 'Ligue a sincronização e cada treino vai direto para os seus anéis de atividade. Com o batimento na mão, a caloria deixa de ser estimativa por tempo e passa a ser o seu esforço real. No PRO, veja o gráfico e quanto tempo você passou em cada zona.',
            component: 'heart-rate',
            alt: 'Gráfico de frequência cardíaca de um treino com as cinco zonas de esforço e o tempo passado em cada uma',
            accent: '#E57373'
        }
    ],

    gallery: {
        title: 'Cada canto pensado',
        subtitle: 'Arraste para o lado.',
        items: [
            { image: 'corrida-resumo', caption: 'Resumo da corrida', text: 'Trajeto, ritmo, velocidade máxima e piques.', alt: 'Resumo de uma corrida com calorias, mapa do trajeto, ritmo, velocidades e piques' },
            { image: 'semana', caption: 'Sua semana', text: 'Treinos, cárdio e descanso, montados para o seu objetivo.', alt: 'Semana de treino montada, com musculação, cárdio e dias de descanso' },
            { image: 'treinos-salvos', caption: 'Suas fichas', text: 'Monte e salve seus treinos, com cor e ícone próprios.', alt: 'Lista de treinos salvos no Foco no Treino' },
            { image: 'progresso-evolucao', caption: 'Evolução física', text: 'Peso, medidas e fotos, com histórico.', alt: 'Gráfico de evolução de peso e medidas corporais' },
            { image: 'progresso-corpo', caption: 'Mapa muscular', text: 'Veja o que já recuperou e o que ainda não.', alt: 'Mapa muscular com estados de recuperação' },
            { image: 'relatorio-pdf', caption: 'Relatório em PDF · PRO', text: 'Um resumo para levar ao médico ou nutricionista.', alt: 'Relatório em PDF gerado pelo Foco no Treino' }
        ]
    },

    differentials: {
        title: 'Por que ele é diferente',
        items: [
            { icon: 'offline', title: 'Offline de verdade', text: 'Sem sinal no subsolo da academia? Problema do outro app. Aqui tudo roda no seu celular.' },
            { icon: 'lock', title: 'Zero cadastro', text: 'Abriu, treinou. Nenhuma conta, nenhum e-mail. Seus dados ficam no seu aparelho.' },
            { icon: 'flame', title: 'Feito pra rotina', text: 'Sequência por semana, missões e níveis pra você não parar na segunda semana — que é onde todo mundo para. E, se parar, o app te ajuda a voltar.' },
            { icon: 'pulse', title: 'Relógio sem nuvem', text: 'Apple Watch e Health Connect conversam com o app direto no aparelho. Opcional, desligado por padrão, e nenhum dado de saúde sai daqui.' }
        ]
    },

    /**
     * Preços do Brasil. Precisam bater com os da App Store e do Google Play:
     * mudou lá, mude aqui no mesmo dia.
     */
    plans: {
        title: 'Treine de graça. Assine se quiser mais.',
        subtitle: 'O essencial não tem prazo nem limite de treinos por semana. O PRO tira os anúncios e cuida da sua evolução.',
        free: {
            name: 'Grátis',
            price: 'R$ 0',
            period: 'para sempre',
            items: [
                'Registro de séries, cargas e descanso, sem limite de treinos feitos',
                'Semana montada pelo seu objetivo e programa guiado para iniciantes',
                'Troca de exercício na hora e 73 exercícios com foto',
                'Corrida, caminhada e bicicleta no mapa, com GPS e sem internet',
                'Cárdio com calorias calculadas para o seu corpo',
                'Recordes, medidas, fotos e mapa dos músculos',
                'Aquecimento, alongamento e mobilidade guiados',
                'Sincronização com o relógio e histórico completo'
            ],
            note: 'Com alguns anúncios e até 3 fichas salvas.'
        },
        pro: {
            name: 'PRO',
            tagline: 'Para evoluir sem adivinhar.',
            items: [
                { title: 'Sem anúncios,', text: 'no app inteiro.' },
                { title: 'Progressão inteligente:', text: 'fez 60 kg × 12 em todas as séries? Hoje ele sugere 62,5 kg × 10.' },
                { title: 'Aviso de estagnação:', text: 'mostra o que parou de evoluir e prepara uma semana mais leve.' },
                { title: 'Sua evolução em gráfico:', text: 'força por exercício e séries por músculo na semana.' },
                { title: 'E mais:', text: 'fichas ilimitadas, zonas de batimento, relatório em PDF e qualquer cor de tema.' }
            ],
            prices: [
                { name: 'Anual, pago por mês', value: 'R$ 9,90', per: '/mês', note: '12 parcelas, total de R$ 118,80', best: 'Recomendado' },
                { name: 'Anual à vista', value: 'R$ 79,90', per: '/ano', note: 'equivale a R$ 6,66 por mês' },
                { name: 'Mensal', value: 'R$ 14,90', per: '/mês', note: 'sem compromisso' }
            ]
        },
        legal: 'Preços no Brasil. A assinatura é feita dentro do app, pela App Store ou pelo Google Play, e renova automaticamente até você cancelar. O anual pago por mês é um compromisso de 12 meses: se você cancelar antes, as parcelas que faltam continuam sendo cobradas. A disponibilidade de cada plano pode variar conforme o aparelho e a loja.'
    },

    finalCta: {
        title: 'Seu próximo treino começa agora.',
        subtitle: 'Baixe grátis e registre a primeira série hoje.'
    },

    footer: {
        privacy: 'Política de privacidade',
        portfolio: 'Feito por Evandro Remolli'
    }
}
