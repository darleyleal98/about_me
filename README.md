# Darley Leal

Portfólio de uma página, em HTML, CSS e JavaScript, pronto para o GitHub Pages. A identidade visual segue o manual da marca DL., versão 1.0, de novembro de 2026. Os textos usam só o que foi informado.

## Como iniciar

O site não usa instalador, banco nem build. Um servidor local basta.

1. Abra o Terminal.
2. Entre na pasta do projeto:

```bash
cd /Users/user/Projects/portfolio
```

3. Confira se o Python 3 está disponível:

```bash
python3 --version
```

4. Suba o servidor na porta 8080:

```bash
python3 -m http.server 8080
```

5. Abra no navegador: [http://localhost:8080](http://localhost:8080).
6. Para encerrar, volte ao Terminal e pressione `Ctrl+C`.

Se a porta 8080 já estiver em uso, o comando avisa e não sobe. Troque o número, por exemplo `python3 -m http.server 8765`, e abra `http://localhost:8765`.

Abra pelo endereço acima. O arquivo `index.html` solto, em `file://`, não é o caminho de trabalho do site.

## O que a página tem

Uma página, com menu para as seções. No celular o menu abre e fecha pelo botão Menu. No desktop os links ficam na barra.

| Seção | Conteúdo |
| --- | --- |
| Sobre | Abas Profissional e Pessoal, retrato e os botões Conheça meus projetos e Baixar currículo |
| Experiência | Engenheiro de Software, Assistente de Governança de TI e Estagiário em Processos e Projetos de TI |
| Projetos | Sete aplicações, cada uma com descrição e tecnologias |
| Habilidades | Mobile, arquitetura, bibliotecas, web, ferramentas, gestão e idiomas |
| Formação | Bacharelado em Engenharia de Software, UNINTER, e pós-graduação em Inteligência Artificial e Machine Learning, UNICESUMAR |
| Contato | E-mail, LinkedIn e GitHub |

Projetos, na ordem da página:

1. Farm Weather
2. GPS Plantio
3. Launcher Android
4. Checklist
5. Finance Buddy, com link para o repositório
6. Keep Memo, com link para o repositório
7. E-Waste Manager, com link para o repositório

Contato:

- darleyleal2103@outlook.com
- https://www.linkedin.com/in/darleyleal
- https://github.com/darleyleal98

Repositórios dos projetos pessoais:

- https://github.com/darleyleal98/finance-buddy-app
- https://github.com/darleyleal98/keep-memo-app
- https://github.com/darleyleal98/e-waste-manager

O currículo público é `documents/curriculo.pdf`. O botão Baixar currículo aponta para ele.

## Identidade

O site é a aplicação institucional da marca: papelaria, site e redes, sem descritor de linha.

| Token | Hex | Uso |
| --- | --- | --- |
| Ivory | `#F3EBDD` | Fundo |
| Sand | `#D9C6AB` | Botão secundário |
| Espresso | `#3C3028` | Texto e monograma |
| Walnut | `#795B43` | Nome da assinatura e textos de apoio |
| Camel | `#B58C65` | Só o ponto do DL. e o filete |

Camel não entra em texto, botão ou fundo. Sobre Sand, o ponto não pode ser Camel.

A Futura PT ainda não está licenciada para a web. O texto usa Jost, a alternativa digital prevista no manual, sob a licença SIL Open Font License (`assets/fonts/OFL.txt`). A Jost não desenha o monograma. O `DL.` em `assets/icons/monogram.svg` é um desenho geométrico próprio, nas proporções do manual, até existir o vetor oficial.

Caixa alta leva espacejamento de pelo menos `0.2em`. O nome da assinatura usa `0.42em`. Não reduza o espacejamento para caber: reduza o corpo.

Há um filete por peça: a linha vertical Camel da assinatura horizontal, no cabeçalho. O monograma aparece uma vez, no topo. A capa traz o retrato em `assets/images/retrato.jpg`.

## Editar

Os caminhos são relativos, para funcionar na raiz do domínio e em `https://usuario.github.io/repositorio/`.

O conteúdo vive em `index.html`. O visual está em `assets/css/style.css` e `assets/css/responsive.css`. O menu, o ano do rodapé e o destaque da seção atual estão em `assets/js/main.js`.

Depois de mudar o CSS, aumente o número em `assets/css/style.css?v=` no `index.html`. Assim o navegador busca o arquivo novo.

Para outro projeto, duplique um `<article class="project">` e preencha nome, descrição e tecnologias. Quando houver repositório público, use o mesmo botão dos projetos pessoais:

```html
<div class="actions">
  <a class="action action-sand" href="https://github.com/USUARIO/REPOSITORIO" rel="noopener noreferrer">Repositório</a>
</div>
```

Para outro vínculo em Experiência, duplique o `<article>`. Não crie empresa, cargo, data ou resultado que você não possa assinar.

Ao trocar o currículo, substitua `documents/curriculo.pdf` e mantenha esse nome.

`assets/images/og.png` é a imagem de pré-visualização. Quando o endereço público existir, troque os `og:image` e `twitter:image` por uma URL absoluta, por exemplo `https://usuario.github.io/repositorio/assets/images/og.png`.

## Publicar no GitHub Pages

1. Crie um repositório vazio no GitHub. O nome pode ser `portfolio` ou `usuario.github.io`.
2. Na pasta do projeto, envie a branch `main`:

```bash
git add .
git commit -m "Publica o portfólio."
git branch -M main
git remote add origin https://github.com/USUARIO/REPOSITORIO.git
git push -u origin main
```

3. No GitHub, abra **Settings**, depois **Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Em **Branch**, escolha `main` e a pasta `/ (root)`. Salve.
6. O endereço fica em **Settings > Pages**. Repositório de projeto: `https://USUARIO.github.io/REPOSITORIO/`. Repositório `USUARIO.github.io`: `https://USUARIO.github.io/`.
7. Para atualizar, altere os arquivos, faça um novo commit e rode `git push`. O Pages republica sozinho.

O arquivo `.nojekyll` impede o GitHub de ignorar pastas no processamento do Jekyll.

## Checklist antes de publicar

- E-mail, LinkedIn e GitHub conferidos.
- Experiência, projetos e habilidades conferidos, sem dado inventado.
- Currículo em PDF revisto.
- `og:image` com URL absoluta, se for compartilhar o link.
- Menu no celular: abrir, fechar, Esc e ir a uma seção.
- Teclado: Tab percorre links e botões com contorno visível.
- Sem rolagem horizontal.
- Camel só no ponto e no filete.

## Arquivos

```
index.html
assets/css/style.css
assets/css/responsive.css
assets/js/main.js
assets/fonts/jost-latin.woff2
assets/fonts/OFL.txt
assets/icons/monogram.svg
assets/icons/monogram-1c.svg
assets/icons/favicon.svg
assets/images/og.png
assets/images/retrato.jpg
documents/curriculo.pdf
robots.txt
.nojekyll
```
