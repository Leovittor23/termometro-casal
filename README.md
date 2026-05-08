# Termômetro do Casal - Site Estático

Um teste interativo de relacionamento pronto para publicação gratuita em plataformas de hospedagem estática.

## 📋 Características

✅ **100% Estático** - Apenas HTML, CSS e JavaScript puro
✅ **Sem Backend** - Funciona completamente no navegador
✅ **Sem Dependências** - Nenhuma biblioteca externa
✅ **Responsivo** - Funciona perfeitamente em mobile
✅ **Offline** - Funciona sem conexão com internet
✅ **Rápido** - Carrega instantaneamente
✅ **Privado** - Dados salvos apenas localmente no navegador

## 🚀 Como Publicar

### Opção 1: Cloudflare Pages (Recomendado - Mais Rápido)

1. **Acesse** https://pages.cloudflare.com/
2. **Crie uma conta** (gratuita com email)
3. **Clique em "Create a project"**
4. **Selecione "Upload assets"**
5. **Faça upload dos 3 arquivos:**
   - `index.html`
   - `style.css`
   - `script.js`
6. **Clique em "Deploy"**
7. **Seu site estará online em segundos!**

**URL será:** `seu-projeto.pages.dev`

---

### Opção 2: GitHub Pages (Melhor para Controle de Versão)

1. **Crie uma conta** em https://github.com (gratuita)
2. **Crie um novo repositório** chamado `seu-usuario.github.io`
3. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/seu-usuario.github.io.git
   cd seu-usuario.github.io
   ```
4. **Copie os 3 arquivos para a pasta:**
   - `index.html`
   - `style.css`
   - `script.js`
5. **Faça commit e push:**
   ```bash
   git add .
   git commit -m "Adicionar Termômetro do Casal"
   git push
   ```
6. **Acesse** `https://seu-usuario.github.io`

**URL será:** `seu-usuario.github.io`

---

### Opção 3: Vercel (Melhor para Performance)

1. **Acesse** https://vercel.com
2. **Crie uma conta** (gratuita com GitHub ou email)
3. **Clique em "New Project"**
4. **Selecione "Import Git Repository"** ou **"Create from Template"**
5. **Se usar Git:**
   - Crie um repositório GitHub com os 3 arquivos
   - Conecte ao Vercel
6. **Se fazer upload direto:**
   - Clique em "Deploy"
   - Faça upload dos 3 arquivos
7. **Seu site estará online em minutos!**

**URL será:** `seu-projeto.vercel.app`

---

## 📁 Estrutura dos Arquivos

```
termometro-casal/
├── index.html      # Página HTML principal
├── style.css       # Estilos CSS (design dark mode)
├── script.js       # Lógica JavaScript (teste completo)
└── README.md       # Este arquivo
```

## 🔧 Como Usar Localmente

1. **Baixe os 3 arquivos** em uma pasta
2. **Abra `index.html`** no navegador (duplo clique)
3. **O site funciona offline!**

## 🎯 Funcionalidades

### Teste Interativo
- 28 perguntas sobre relacionamento
- 6 áreas de avaliação:
  - Conexão Emocional
  - Comunicação
  - Desejo e Intimidade
  - Rotina e Admiração
  - Respeito, Limites e Confiança
  - Satisfação Individual

### Modos de Resposta
- **Solo:** Você responde baseado na sua percepção
- **Casal:** Vocês respondem juntos e veem o alinhamento

### Resultados
- Diagnóstico personalizado (4 níveis)
- Gráficos de pontuação por área
- Recomendações específicas
- Link para o curso (Hotmart)

### Compartilhamento
- Copiar link do resultado
- Compartilhar resultado com amigos
- Resultado codificado na URL

## 🔐 Privacidade

✅ **Nenhum dado é enviado para servidor**
✅ **Tudo é processado localmente**
✅ **Cookies não são usados**
✅ **Dados salvos apenas no navegador (localStorage)**

## 🎨 Personalização

### Mudar Cores
Abra `style.css` e modifique as variáveis CSS:

```css
:root {
    --accent-gold: #d4af37;      /* Cor dourada */
    --accent-light-blue: #3b82f6; /* Cor azul */
    --dark-bg: #0a0e27;          /* Fundo escuro */
}
```

### Mudar Perguntas
Abra `script.js` e procure por `const testData`:

```javascript
const testData = {
    areas: [
        {
            id: 'conexao',
            name: 'Conexão Emocional',
            questions: [
                {
                    id: 'q1',
                    text: 'Sua pergunta aqui',
                    options: ['Opção 1', 'Opção 2', 'Opção 3', 'Opção 4'],
                    scores: [10, 7, 4, 1]
                }
            ]
        }
    ]
};
```

### Mudar Link do Curso
Procure por `https://go.hotmart.com/V105662670S` em `script.js` e substitua pelo seu link.

## 📊 Domínios Personalizados

### Com Cloudflare Pages
1. Compre um domínio (GoDaddy, Namecheap, etc)
2. Vá para Cloudflare Pages → Settings
3. Clique em "Custom domains"
4. Adicione seu domínio
5. Siga as instruções para apontar o DNS

### Com GitHub Pages
1. Compre um domínio
2. Vá para Settings do repositório
3. Procure por "Pages"
4. Em "Custom domain", adicione seu domínio
5. Configure o DNS no provedor

### Com Vercel
1. Compre um domínio
2. Vá para Vercel → Settings
3. Clique em "Domains"
4. Adicione seu domínio
5. Siga as instruções de DNS

## 🆘 Troubleshooting

### O site não carrega
- Verifique se os 3 arquivos estão na mesma pasta
- Certifique-se de que `index.html` está referenciando `style.css` e `script.js` corretamente

### O teste não funciona
- Limpe o cache do navegador (Ctrl+Shift+Delete)
- Tente em outro navegador
- Verifique o console (F12) para erros

### O link do Hotmart não funciona
- Verifique se o link está correto em `script.js`
- Teste o link diretamente no navegador

### Resultado não carrega ao compartilhar
- O link compartilhado é muito longo? Encurte com bit.ly ou tinyurl.com
- Verifique se o navegador suporta localStorage

## 📱 Compatibilidade

✅ Chrome/Chromium
✅ Firefox
✅ Safari
✅ Edge
✅ Opera
✅ Navegadores Mobile

## 📈 Analytics

Para adicionar Google Analytics:

1. Crie uma conta em https://analytics.google.com
2. Adicione seu site
3. Copie o código de rastreamento
4. Cole antes de `</head>` em `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

## 🔗 Links Úteis

- [Cloudflare Pages](https://pages.cloudflare.com/)
- [GitHub Pages](https://pages.github.com/)
- [Vercel](https://vercel.com/)
- [Hotmart](https://www.hotmart.com/)

## 📝 Licença

Este projeto é de uso livre. Personalize conforme necessário!

## 🤝 Suporte

Se tiver dúvidas sobre publicação:
1. Consulte a documentação da plataforma escolhida
2. Verifique se os arquivos estão corretos
3. Teste localmente primeiro

---

**Pronto para publicar? Escolha uma das 3 opções acima e seu site estará online em minutos!** 🚀
