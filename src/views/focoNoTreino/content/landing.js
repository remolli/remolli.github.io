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
        documentTitle: 'Foco no Treino — treino offline, rápido e motivador',
        htmlLang: 'pt-BR'
    },

    brand: {
        name: 'Foco no Treino',
        company: 'Remolli Tech'
    },

    hero: {
        eyebrow: 'Musculação e cárdio · iPhone e Android',
        title: ['Cada série conta.', 'Agora você tem'],
        titleAccent: 'prova disso.',
        subtitle: 'O Foco no Treino registra cada repetição, cárdio e medida — e transforma tudo em recordes, gráficos e níveis. Funciona 100% offline, no seu bolso.',
        badges: ['Offline de verdade', 'Sem cadastro', 'Grátis para baixar', 'Sincroniza com o relógio']
    },

    stats: [
        { value: 60, suffix: '+', label: 'exercícios com demonstração' },
        { value: 5, suffix: '', label: 'modalidades de cárdio' },
        { value: 5, suffix: '', label: 'zonas de treino no gráfico de FC' },
        { value: 0, suffix: '', label: 'cadastros para começar' }
    ],

    simulator: {
        kicker: 'Experimente agora',
        title: 'Sinta o app antes de baixar',
        subtitle: 'Esta é a tela de execução real do Foco no Treino. Conclua as três séries e veja o que acontece.',
        hint: 'Toque em “Concluir série” para começar'
    },

    pillars: [
        {
            kicker: 'Treino',
            title: 'Treine sem pensar',
            text: 'Rotinas prontas ou do seu jeito. Séries, carga e descanso na tela, cronômetro rodando e a demonstração de cada exercício a um toque.',
            image: 'treino-execucao',
            alt: 'Tela de execução de treino do Foco no Treino, com séries, carga e cronômetro de descanso',
            accent: '#00E676'
        },
        {
            kicker: 'Cárdio',
            title: 'Cárdio que vira número',
            text: 'Esteira, corrida, caminhada, bike e escada. Tempo, ritmo, distância, velocidade média e gasto calórico estimado ao fim de cada sessão.',
            image: 'cardio',
            alt: 'Resumo de uma corrida concluída no Foco no Treino, com calorias, distância e ritmo médio',
            accent: '#FF8A3D'
        },
        {
            kicker: 'Relógio',
            title: 'O que seu relógio sabe, o app usa',
            text: 'Ligue a sincronização e cada treino vai direto para os seus anéis de atividade. Com o batimento na mão, a caloria deixa de ser estimativa por tempo e passa a ser o seu esforço real. No PRO, veja o gráfico e quanto tempo você passou em cada zona.',
            component: 'heart-rate',
            alt: 'Gráfico de frequência cardíaca de um treino com as cinco zonas de esforço e o tempo passado em cada uma',
            accent: '#E57373'
        },
        {
            kicker: 'Progresso',
            title: 'Progresso que você vê',
            text: 'Recordes pessoais, tendências, evolução física e mapa muscular. Seis painéis contando uma história só: a sua.',
            image: 'progresso-recordes',
            alt: 'Painel de recordes pessoais do Foco no Treino, com 1RM estimado e volume por exercício',
            accent: '#FFC94D'
        },
        {
            kicker: 'Constância',
            title: 'Volte amanhã',
            text: 'XP, níveis, sequência e missões do dia. Confete quando você termina. Porque constância é o treino de verdade.',
            image: 'treino-concluido',
            alt: 'Tela de treino concluído do Foco no Treino, com confete, XP ganho e subida de nível',
            accent: '#8B5CF6'
        }
    ],

    gallery: {
        title: 'Cada canto pensado',
        subtitle: 'Arraste para o lado.',
        items: [
            { image: 'treinos-salvos', caption: 'Suas rotinas', text: 'Salve seus treinos com cor e ícone próprios.', alt: 'Lista de treinos salvos no Foco no Treino' },
            { image: 'progresso-evolucao', caption: 'Evolução física', text: 'Peso e medidas em gráfico, com histórico.', alt: 'Gráfico de evolução de peso e medidas corporais' },
            { image: 'progresso-corpo', caption: 'Mapa muscular', text: 'Veja o que já recuperou e o que ainda não.', alt: 'Mapa muscular com estados de recuperação' },
            { image: 'relatorio-pdf', caption: 'Relatório em PDF', text: 'Um resumo para levar ao médico ou nutricionista.', alt: 'Relatório em PDF gerado pelo Foco no Treino' }
        ]
    },

    differentials: {
        title: 'Por que ele é diferente',
        items: [
            { icon: 'offline', title: 'Offline de verdade', text: 'Sem sinal no subsolo da academia? Problema do outro app. Aqui tudo roda no seu celular.' },
            { icon: 'lock', title: 'Zero cadastro', text: 'Abriu, treinou. Nenhuma conta, nenhum e-mail. Seus dados ficam no seu aparelho.' },
            { icon: 'flame', title: 'Feito pra rotina', text: 'Sequência, missões e níveis pra você não parar na segunda semana — que é onde todo mundo para.' },
            { icon: 'pulse', title: 'Relógio sem nuvem', text: 'Apple Watch e Health Connect conversam com o app direto no aparelho. Opcional, desligado por padrão, e nenhum dado de saúde sai daqui.' }
        ]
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
