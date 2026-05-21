# Projeto: Roleta de Sorteio Online

## 1) Objetivo do projeto
Criar um site simples e responsivo com uma roleta de 4 seções para sorteio entre os nomes:
- Glauco
- Amanda
- Paula
- Carlos

A aplicação deve permitir girar a roleta por meio do botão **GIRE AGORA** e cumprir a regra de negócio principal: em um ciclo de 4 giros, todos os 4 nomes devem ser sorteados sem repetição. Após o 4º giro, um novo ciclo inicia automaticamente.

---

## 2) Planejamento (escopo funcional)

### Funcionalidades obrigatórias
1. Exibir roleta dividida em 4 setores iguais com os nomes solicitados.
2. Exibir botão **GIRE AGORA**.
3. Ao clicar no botão, a roleta deve girar com animação e parar em um nome aleatório válido.
4. No ciclo atual (até 4 giros), nomes já sorteados não podem ser sorteados novamente.
5. Quando um nome for sorteado, seu setor deve ficar cinza para indicar indisponibilidade no ciclo atual.
6. Após 4 giros, reiniciar ciclo (cores e disponibilidade).

### Funcionalidades complementares recomendadas
- Exibir histórico dos sorteios no ciclo.
- Mensagem visual de “novo ciclo iniciado”.
- Bloqueio de clique durante animação para evitar múltiplos giros simultâneos.

---

## 3) Melhor linguagem e método de desenvolvimento

## Linguagem/stack recomendada
Para este projeto, a melhor escolha é:
- **HTML5** para estrutura
- **CSS3** para estilo e animações
- **JavaScript (ES6+)** para lógica da roleta e regras de negócio

### Por que essa é a melhor opção
- Projeto pequeno, de baixa complexidade de back-end.
- Pode rodar 100% no navegador (sem servidor obrigatório para lógica).
- Alta velocidade de desenvolvimento e manutenção.
- Fácil hospedagem estática (GitHub Pages, Netlify, Vercel, etc.).

## Método de desenvolvimento recomendado
- **MVP + desenvolvimento incremental**
  1. Entregar primeiro a roleta com giro e sorteio sem repetição.
  2. Refinar UX (animação, acessibilidade, responsividade).
  3. Adicionar observabilidade mínima (logs/estado visível).

- **Abordagem técnica**
  - Estado em memória com lista de nomes disponíveis no ciclo.
  - Algoritmo de seleção aleatória sem repetição: remover nome sorteado da lista disponível.
  - Reset automático quando a lista disponível ficar vazia.

---

## 4) Regras de negócio (formalização)
1. Conjunto fixo por ciclo: `{Glauco, Amanda, Paula, Carlos}`.
2. Cada clique válido realiza 1 sorteio.
3. No mesmo ciclo, um nome não pode ser sorteado mais de uma vez.
4. Ao completar 4 sorteios, reiniciar ciclo automaticamente.
5. Setor sorteado no ciclo atual muda para cinza.
6. Enquanto animação estiver em execução, novo giro deve ser bloqueado.

---

## 5) Arquitetura simples do front-end
- `index.html`: estrutura da página e elementos de UI.
- `styles.css`: layout, tema, roleta e animações.
- `script.js`: estado do jogo, sorteio sem repetição, controle de animação e atualização visual.

---

## 6) Critérios de aceite
- [ ] A roleta possui 4 setores com os nomes corretos.
- [ ] O botão **GIRE AGORA** inicia o giro.
- [ ] Em 4 giros consecutivos, os 4 nomes saem sem repetição.
- [ ] No 5º giro, o ciclo é reiniciado e nomes podem voltar a aparecer.
- [ ] Setor sorteado fica cinza até terminar o ciclo.
- [ ] Interface funciona em desktop e mobile.

---

## 7) Próximos passos sugeridos
1. Ajustar identidade visual (cores, tipografia, branding).
2. Incluir efeitos sonoros opcionais.
3. Adicionar configuração dinâmica de nomes e quantidade de setores.
4. Criar testes automatizados para a regra “sem repetição por ciclo”.


## 8) Publicação em produção no GitHub (GitHub Pages)
Este repositório já inclui workflow automático em `.github/workflows/deploy-gh-pages.yml`.

Passos:
1. Suba este repositório para o GitHub.
2. Vá em **Settings > Pages**.
3. Em **Build and deployment**, selecione **GitHub Actions**.
4. Faça push na branch configurada (`main`, `master` ou `work`).
5. Aguarde o workflow "Deploy static site to GitHub Pages" finalizar.
6. A URL de produção ficará disponível na seção de Pages do repositório.

## 9) Novos assets visuais (OpenAI) e áudio da roleta
Para esta versão, o projeto espera os seguintes arquivos locais:
- `assets/wheel-realistic.png` (roleta hiper-realista no estilo do site)
- `assets/casino-espanhol-luxo.png` (cenário de cassino espanhol chique, sem pessoas)
- `assets/roulette-4s.mp3` (som da roleta com exatamente 4 segundos)

### Prompts sugeridos para geração de imagem (OpenAI)
1. **Roleta (primeiro plano)**
   - "Hyper-realistic casino roulette wheel top view, luxury polished wood and brass, dramatic cinematic lighting, high detail, centered composition, no text, transparent/clean background look, style matching a dark-blue modern casino website UI"
2. **Background do site**
   - "Ultra realistic luxury Spanish casino interior, elegant architecture, warm golden lights, rich textures, empty scene, no people, no text, wide background composition for website hero"

### Como cortar o áudio para 4 segundos
Com FFmpeg:
```bash
ffmpeg -i "freesound_community-spinner-86695.mp3" -t 4 -acodec libmp3lame -q:a 2 assets/roulette-4s.mp3
```
