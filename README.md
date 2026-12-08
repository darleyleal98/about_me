# Darley Leal

Portfólio de uma página, em HTML, CSS e TypeScript, pronto para o GitHub Pages. A identidade visual segue o manual da marca DL., versão 1.0, de novembro de 2026. Os textos usam só o que foi informado.

## Como iniciar

A página é estática. Não há banco. O script é TypeScript e o navegador carrega o JavaScript compilado em `assets/js/main.js`. Para ver o site, um servidor local basta.

1. Abra o Terminal.
2. Entre na pasta do projeto:

```bash
~ about_me
```

3. Confira se o Python 3 está disponível:

```bash
python3 --version
```

4. Suba o servidor na porta 8080:

```bash
py -m http.server 8080
```

5. Abra no navegador: [http://localhost:8080](http://localhost:8080).
6. Para encerrar, volte ao Terminal e pressione `Ctrl+C`.

Se a porta 8080 já estiver em uso, o comando avisa e não sobe. Troque o número, por exemplo `python3 -m http.server 8765`, e abra `http://localhost:8765`.

Abra pelo endereço acima. O arquivo `index.html` solto, em `file://`, não é o caminho de trabalho do site.

## O que a página tem

Uma página, com menu para as seções. No celular o menu abre e fecha pelo ícone à esquerda do monograma. No desktop os links ficam centralizados, abaixo da assinatura.

| Seção | Conteúdo |
| --- | --- |
| Sobre | Abas Profissional e Pessoal, retrato e o botão Conheça meus projetos |
| Experiência | Três vínculos em cards de um carrossel |
| Projetos | Sete aplicações em cards de um carrossel, cada uma com descrição e tecnologias |
| Habilidades | Mobile, arquitetura, bibliotecas, web, ferramentas, gestão e idiomas |
| Formação | Bacharelado em Engenharia de Software, UNINTER, e pós-graduação em Inteligência Artificial e Machine Learning, UNICESUMAR |
| Contato | E-mail, LinkedIn e GitHub em botões de ícone, abaixo do texto, e a cidade com ícone de local, centralizada |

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

## Identidade

O site é a aplicação institucional da marca: papelaria, site e redes, sem descritor de linha.

| Token | Hex | Uso |
| --- | --- | --- |
| Ivory | `#F3EBDD` | Fundo |
| Sand | `#D9C6AB` | Filete horizontal |
| Espresso | `#3C3028` | Texto e monograma |
| Walnut | `#795B43` | Nome da assinatura e textos de apoio |
| Camel | `#B58C65` | Ponto do DL., pontos do título e o filete |

Camel não entra em texto, botão ou fundo. Sobre Sand, o ponto não pode ser Camel.

A Futura PT ainda não está licenciada para a web. O texto usa Jost, a alternativa digital prevista no manual, sob a licença SIL Open Font License (`assets/fonts/OFL.txt`). A Jost não desenha o monograma. O `DL.` do cabeçalho e do rodapé segue o manual: Futura Medium redesenhada, espacejamento −10, letras espresso e ponto camel, em `assets/icons/monogram.svg`. `monogram-1c.svg` repete o desenho com o ponto em espresso. A assinatura horizontal usa nome com altura de 0,28 H, filete de 0,85 H e espaços de 0,6 H.

Caixa alta leva espacejamento de pelo menos `0.2em`. O nome da assinatura usa `0.42em`. Não reduza o espacejamento para caber: reduza o corpo.

O filete Camel curto fica sob o título de abertura. O filete vertical da assinatura entra no cabeçalho a partir de 720 px. O filete Sand limita o card do título e os cards do carrossel, e separa a base do rodapé. O monograma grande fica no topo; o pequeno, à esquerda do ano. A capa traz o retrato em `assets/images/retrato.jpg`. O botão principal é espresso. O secundário é contorno, sem preenchimento.

## Editar

Os caminhos são relativos, para funcionar na raiz do domínio e em `https://usuario.github.io/repositorio/`.

O conteúdo vive em `index.html`. O visual está em `assets/css/style.css` e `assets/css/responsive.css`. O menu, o ano do rodapé, o destaque da seção atual, a entrada das seções e os carrosséis estão em `src/main.ts`.

Depois de mudar o CSS, aumente o número em `assets/css/style.css?v=` no `index.html`. Depois de mudar o script, compile e aumente o número em `assets/js/main.js?v=`. Assim o navegador busca o arquivo novo.

Para compilar o script, com Node instalado, na pasta do projeto:

```bash
npm install
npm run build
```

`npm run build` executa `tsc`, lê `src/main.ts` e grava `assets/js/main.js`. O `tsconfig.json` usa `strict`, alvo ES2020 e não gera módulos: o arquivo continua um script clássico, o mesmo que o `index.html` inclui.

Para outro projeto, duplique um `<article class="project">` e preencha nome, descrição e tecnologias. Quando houver repositório público, use o mesmo botão dos projetos pessoais:

```html
<div class="actions">
  <a class="action action-ghost" href="https://github.com/USUARIO/REPOSITORIO" rel="noopener noreferrer">Repositório</a>
</div>
```

Para outro vínculo em Experiência, duplique o `<article>`. Não crie empresa, cargo, data ou resultado que você não possa assinar.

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
- Camel só no ponto do DL., nos pontos do título, no filete e no foco.

## Arquivos

```
index.html
package.json
tsconfig.json
src/main.ts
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
