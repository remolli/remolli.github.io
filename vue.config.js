const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: true,
  /**
   * Duas entradas para o mesmo SPA, cada uma com o seu <head>.
   * A landing /foco-no-treino recebe tráfego pago e é compartilhada — os
   * crawlers do Meta/WhatsApp não executam JS, então o title/OG dela precisa
   * estar no HTML servido, não só no onMounted da view.
   */
  pages: {
    index: {
      entry: 'src/main.js',
      template: 'public/index.html',
      filename: 'index.html'
    },
    focoNoTreino: {
      entry: 'src/main.js',
      template: 'public/foco-no-treino.html',
      filename: 'foco-no-treino/index.html'
    }
  }
})
