# Pré-Venda TikTok - Instruções de Upload na Hostinger

## 📁 Arquivos Inclusos

- `index.html` - Página principal
- `styles.css` - Estilos CSS
- `script.js` - Funcionalidade JavaScript
- `README.md` - Este arquivo

## 🚀 Como Fazer Upload na Hostinger

### Passo 1: Acessar o Gerenciador de Arquivos
1. Faça login na sua conta Hostinger
2. Vá para **Gerenciador de Arquivos** (File Manager)
3. Navegue até a pasta onde deseja colocar a pré-venda (ex: `public_html/` ou uma subpasta)

### Passo 2: Upload dos Arquivos
1. Clique em **Upload** ou arraste os 3 arquivos:
   - `index.html`
   - `styles.css`
   - `script.js`

2. Certifique-se de que os 3 arquivos estão **na mesma pasta**

### Passo 3: Acessar a Página
- Se fez upload na raiz: `https://seudominio.com`
- Se fez upload em uma subpasta: `https://seudominio.com/nomepasta`

## ⚙️ Configuração Importante

### Alterar a URL de Redirecionamento

Abra o arquivo `script.js` e procure por esta linha:

```javascript
const targetUrl = 'https://meusite.com';
```

**Substitua `https://meusite.com` pela sua URL real de destino.**

Você pode editar este arquivo diretamente no Gerenciador de Arquivos da Hostinger:
1. Clique com botão direito em `script.js`
2. Selecione **Editar**
3. Procure pela URL e substitua
4. Clique em **Salvar**

## 🎨 Personalizações Opcionais

### Mudar o Texto da Página
Abra `index.html` e procure por:
```html
<h1 class="main-text">Cliquez sur le bouton ci-dessous pour continuer</h1>
```

Substitua o texto conforme necessário.

### Mudar a Cor do Botão
Abra `styles.css` e procure por:
```css
background-color: #FF0050;  /* Vermelho TikTok */
```

Substitua pelo código de cor desejado (ex: `#0066FF` para azul).

### Mudar o Texto do Botão
Abra `index.html` e procure por:
```html
<button class="cta-button" onclick="redirectToSite()">
    Continuer
</button>
```

Substitua "Continuer" pelo texto desejado.

## 📊 Adicionar Google Analytics (Opcional)

Se deseja rastrear cliques, adicione este código no `index.html`, antes da tag `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=SEU_ID_AQUI"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'SEU_ID_AQUI');
</script>
```

Substitua `SEU_ID_AQUI` pelo seu ID do Google Analytics.

## 🔧 Troubleshooting

### A página não carrega corretamente
- Verifique se os 3 arquivos estão na mesma pasta
- Limpe o cache do navegador (Ctrl+Shift+Del ou Cmd+Shift+Del)
- Verifique se o arquivo `index.html` é o arquivo padrão

### O botão não redireciona
- Verifique se a URL em `script.js` está correta
- Certifique-se de que a URL começa com `https://` ou `http://`
- Teste em um navegador diferente

### Estilos não aparecem
- Verifique se `styles.css` está na mesma pasta que `index.html`
- Limpe o cache do navegador
- Verifique as permissões de arquivo (deve ser 644)

## 📱 Compatibilidade

- ✅ Chrome, Firefox, Safari, Edge
- ✅ Mobile (iOS e Android)
- ✅ Tablets
- ✅ Desktop

## 💡 Dicas

1. **Teste antes de publicar**: Acesse a URL em diferentes dispositivos
2. **Monitore conversões**: Use Google Analytics para acompanhar cliques
3. **Otimize a URL de destino**: Use parâmetros UTM para rastrear origem do tráfego
4. **Backup**: Mantenha uma cópia destes arquivos em seu computador

---

**Pronto para usar! 🚀**
