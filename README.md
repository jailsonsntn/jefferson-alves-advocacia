# Jefferson Alves — Advocacia (Marília/SP)

Landing page de conversão para o escritório do advogado Jefferson Alves, em Marília e região.
Identidade em preto e dourado, foco em geração de contato pelo WhatsApp.

**No ar:** https://jefferson-alves-advocacia-asp8qq-preview.freebuff.site

## Estrutura

```
index.html      página única (hero, atuação, como funciona, advogado, FAQ, contato)
styles.css      todo o estilo, sem framework
script.js       links de WhatsApp com mensagem por seção, menu mobile, animações
assets/         imagens do hero e da seção do advogado
```

HTML, CSS e JavaScript puros — não precisa de build, npm ou servidor de aplicação.

## Rodar localmente

```bash
python -m http.server 4173 --bind 127.0.0.1
```

Depois abra http://127.0.0.1:4173

## Antes de publicar em produção

Dados que precisam da confirmação do escritório:

- **Telefone/WhatsApp**: o site usa `+55 11 99481-8158`, número informado na conversa inicial.
  Está centralizado no `script.js` (`NUMERO`) e nos links `href` do `index.html`.
- **Áreas de atuação**: as seis da página foram uma suposição de trabalho.
- **OAB/SP e endereço**: ainda não incluídos.
- **Instagram**: não incluído (perfis não confirmados).

## Conteúdo e conformidade

Textos informativos, sem promessa de resultado e sem captação de clientela, seguindo o
Código de Ética e Disciplina da OAB e o Provimento nº 205/2021 do Conselho Federal.
