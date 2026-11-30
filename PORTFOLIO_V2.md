# Portfólio Estatístico Digital v2.0 — projeto e auditoria E00

Início: 30/11/2026. Base: main, commit fc5e8ca4564535af7945514bdaed4e78bcf0f0f5 (02/10/2026).
Branch de trabalho: portfolio-v2. O autor autorizou a publicação da versão 2.0 em 30/11/2026.

## Objetivo
Ampliar o portfólio editorial existente para apresentar Ricardo Scotta como estatístico e autor, com estudos aplicados, laboratórios, livros, artigos e contato. Priorizar descoberta orgânica e compreensão tanto por leitores técnicos quanto por decisores. Manter domínio, GitHub Pages e ferramentas gratuitas; evitar dependências desnecessárias. Preservar a voz autoral e não inventar credenciais, resultados ou serviços.

## E00 — auditoria
**Estado em 30/11/2026: auditoria encerrada com limitações documentadas.** [Relatório e linha de base](docs/portfolio-v2/E00.md).
- Repositório público, HTML/CSS estático, CSS compartilhado, sem framework geral; fontes Quarto específicos do livro.
- GitHub Pages publica main conforme README; workflow de referência da auditoria concluído com sucesso em 02/10/2026 (https://github.com/riscotta/riscotta.github.io/actions/runs/37003992141). A disponibilidade atual foi verificada na E00.
- CNAME: ricardoscotta.com.br. Sitemap contém nove URLs, todas correspondentes às páginas HTML existentes; robots.txt permite rastreamento e aponta para sitemap. 404 tem noindex.
- As nove páginas têm título, meta description, viewport, idioma pt-BR e h1; não foram encontrados canonical, Open Graph, dados estruturados ou imagens HTML nas páginas auditadas. A página inicial tem navegação Livros, Sobre, Errata, formulário Brevo e link LinkedIn. Não há área de estudos nem links diretos para GitHub na home. CSS tem media query para 760px. O teste visual e a matriz responsiva estão na E00.
- STATUS_E11.md confirma evolução editorial anterior aprovada, catálogo, privacidade, double opt-in e compatibilidade de URLs. Não modificar consentimento ou formulário sem necessidade; caso analytics seja adotado, avaliar privacidade antes.
- Verificados domínio, DNS, HTTPS, redirecionamentos, nove rotas, sitemap, robots, 404 e renderização do Brevo. A linha de base de laboratório está registrada. Retestar desempenho público, links externos, overflow a 320 px e fluxo completo do cadastro antes da publicação.
- Não há dados de tráfego ou acesso à Search Console verificados. Não prometer posições ou crescimento.

## Escopo e preservação
Manter /, /livros/, /livro/, /bayes-r-stan/, /bayes-r-stan/conteudo/, /bayes-r-stan/reproducibilidade/, /sobre/, /errata/, /privacidade/, CNAME, links Amazon, formulário Brevo e seus consentimentos, e compatibilidade com URLs divulgadas. Acrescentar /projetos/ e páginas individuais, /artigos/, /laboratorio/ e /contato/ conforme arquitetura E01. Preservar fontes Quarto.
Catálogo inicial: mortalidade SP 0–74, PNAD Contínua I, cães raça/F5, IOM Missing Migrants, laboratório Baseball hierárquico. O README de https://github.com/riscotta/bayes-stan-r distingue 21 estudos aplicados e 12 laboratórios. As rotas são candidatas, não homologação. Cada página deve informar problema, fonte, método, resultados delimitados, limitações, nível de reprodução, direitos, código e relatório. Não redistribuir dados/derivados/imagens sem verificar direitos, nem confundir auditoria N2 com reexecução inferencial. Usar gráficos reais somente quando autorizados; diagramas conceituais claramente rotulados. Foto e capa original dependem de material fornecido/autorizado pelo autor.

## Roadmap e critérios de aceite
| Etapa | Entrega e aceite | Estado |
|---|---|---|
| E00 | Inventário, base versionada, diagnóstico e pendências verificáveis | Encerrada com limitações em 30/11/2026 |
| E01 | Arquitetura, públicos, navegação e posicionamento; preservar rotas | Concluída. [Arquitetura](docs/portfolio-v2/E01.md) |
| E02 | Protótipos desktop/mobile, identidade, imagens e componentes; aprovação do autor | [Aprovada pelo autor em 30/11/2026](docs/portfolio-v2/E02.md) |
| E03 | Home responsiva, sem regressão de links e cadastro | Concluída |
| E04 | Catálogo de estudos e laboratórios, links GitHub verificados | Concluída |
| E05 | Cinco páginas iniciais, evidência e licenciamento por estudo | Concluída |
| E06 | Livros, artigos, sobre e contato; aprovação do conjunto | [Aprovada pelo autor em 30/11/2026](docs/portfolio-v2/E06.md) |
| E07 | SEO: títulos, descrições, canonical, sitemap, OG, dados estruturados adequados, links internos, alt, desempenho | [Concluída](docs/portfolio-v2/E07.md) |
| E08 | Search Console e linha de base; monitoramento compatível com privacidade; registrar limitações | [Protocolo e base técnica registrados](docs/portfolio-v2/E08.md); histórico orgânico pendente |
| E09 | Testes desktop/mobile, acessibilidade, links, deploy, domínio e autorização explícita do autor antes do merge | [Publicada e verificada](docs/portfolio-v2/E09.md) |
| E10 | README e procedimento de publicação/manutenção; registro final | [Concluída](README.md) |

## Regras de execução
Uma etapa por vez; atualizar este registro e evidências; não alterar o repositório de estudos sem escopo próprio. Manter alterações isoladas na branch portfolio-v2, usar revisão por PR e não publicar antes do gate E09. Gates principais E02, E06 e E09. Evitar migração de framework sem benefício demonstrado. Testar HTML, links, sitemap, navegação teclado, mobile, formulário e visualizações. Medir SEO com impressões, cliques, CTR, consultas e páginas em janelas de 30/60/90 dias após linha de base. Não declarar execução, teste ou aprovação sem evidência.

## Referências
- https://github.com/riscotta/riscotta.github.io/blob/main/STATUS_E11.md
- https://github.com/riscotta/bayes-stan-r/blob/main/README.md
- https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- https://developers.google.com/search/docs/appearance/structured-data/profile-page
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap

## Evidências de implementação

- **E03** — Home implementada conforme gate E02. Chromium/axe a 1440, 390 e 320 px, sem overflow ou violações automáticas no conteúdo principal. Atalho de teclado, âncora e destinos da home conferidos. Iframe Brevo idêntico ao da produção; confirmação por e-mail fica para E09.

- **E04** — Catálogos de projetos e laboratório com quatro estudos e um laboratório. Sete caminhos GitHub conferidos: os cinco READMEs, catálogo de scripts e taxonomia. Nove renderizações sem overflow ou violações automáticas. Sitemap ampliado para 11 rotas.

- **E05** — Cinco páginas com fontes, método, alcance do achado, restrições de reprodução e direitos. Conferidas contra os cinco READMEs, os relatórios e o inventário de proveniência de bayes-stan-r (referência f2ed57f). Gráfico F5 original a partir dos três valores publicados no relatório; fonte Dryad com CC0 registrada no inventário. Sem republicação de bases. 24 renderizações sem overflow ou violações automáticas. O sitemap reúne 16 rotas.

- **E06** — Área editorial, Artigos, Sobre e Contato integrados. 18 rotas, 224 referências internas, iframe e URLs legadas conferidos. Em Chromium, 54 renderizações sem overflow nem violações automáticas no conteúdo principal. Detalhes e pendências no registro E06.

- **E07** — Canonicals e Open Graph nas 18 URLs, dados estruturados no Início, Sobre e Livro, card social próprio. Verificação estática e benchmark local comparativo no registro E07.

- **E08** — Linha de base técnica consolidada, protocolo de janelas 30/60/90 e decisão de não adicionar instrumentação nesta versão. GSC exige acesso ou exportação, PSI voltou a retornar HTTP 429.

- **E09** — Ensaios pré-publicação documentados, 54 renderizações e 224 referências internas verificadas. Domínio atual validado. Limitações de terceiros e procedimento pós-merge no registro E09.

- **Publicação v2.0** — PR #5 integrado à main em 076343a. GitHub Pages confirmou o deploy. Em produção foram validadas 18 rotas, seis recursos e quatro redirects. Detalhes das verificações no registro E09.

- **E10** — README de manutenção publicado na branch de trabalho, com fluxo de inclusão de estudos e artigos, validação, GitHub Pages e acompanhamento de métricas.

## Continuidade
Acompanhar as rodadas de 30/12/2026, 29/01/2027 e 28/02/2027 conforme E08. Quando houver acesso autorizado à Search Console, registrar o histórico disponível e validar o índice. O teste de confirmação Brevo requer uma caixa de teste autorizada. A versão 2.0 está disponível em https://ricardoscotta.com.br/.
