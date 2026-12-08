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
        subtitle: 'Treino pronto para o seu nível em 1 minuto, programa guiado para quem está começando e progressão de carga para quem já treina. Cada série vira recorde, gráfico e nível — 100% offline, no seu bolso.',
        badges: ['Offline de verdade', 'Sem cadastro', 'Grátis para baixar', 'Programa guiado', 'Sincroniza com o relógio']
    },

    stats: [
        { value: 85, suffix: '', label: 'exercícios e alongamentos com demonstração' },
        { value: 5, suffix: '', label: 'modalidades de cárdio' },
        { value: 4, suffix: '', label: 'semanas de programa guiado' },
        { value: 0, suffix: '', label: 'cadastros para começar' }
    ],

    simulator: {
        kicker: 'Experimente agora',
        title: 'Sinta o app antes de baixar',
        subtitle: 'Esta é a tela de execução real do Foco no Treino. Conclua as três séries e veja o que acontece.',
        hint: 'Toque em “Concluir série” para começar'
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
            kicker: 'Constância',
            title: 'Descansar não quebra sua sequência',
            text: 'A sequência conta semanas com a meta cumprida, não dias seguidos — treinar 3x por semana já vale. Sumiu por uma semana? O app te recebe de volta com um treino mais leve, sem culpa.',
            component: 'streak',
            accent: '#FF8A3D'
        },
        {
            kicker: 'Para quem já treina · PRO',
            title: 'O app diz quando subir a carga',
            text: 'Progressão inteligente a cada treino: mesma carga e mais uma repetição, ou carga maior quando você fecha a faixa. Aviso de platô com semana mais leve para destravar, e séries por músculo na semana com a faixa que gera resultado.',
            component: 'progression',
            accent: '#FFC94D'
        },
        {
            kicker: 'Progresso',
            title: 'Recordes que se anotam sozinhos',
            text: 'Carga máxima, 1RM estimado e volume detectados a cada treino. Junto com tendências, evolução física e mapa muscular: seis painéis contando uma história só, a sua.',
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
            { icon: 'flame', title: 'Feito pra rotina', text: 'Sequência por semana, missões e níveis pra você não parar na segunda semana — que é onde todo mundo para. E, se parar, o app te ajuda a voltar.' },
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
