# Portfólio Estatístico Digital v2.0 — projeto e auditoria E00

Início: 30/11/2026. Base: main, commit fc5e8ca4564535af7945514bdaed4e78bcf0f0f5 (02/10/2026).
Branch de trabalho: portfolio-v2. Não integrar à main antes da autorização de publicação.

## Objetivo
Ampliar o portfólio editorial existente para apresentar Ricardo Scotta como estatístico e autor, com estudos aplicados, laboratórios, livros, artigos e contato. Priorizar descoberta orgânica e compreensão tanto por leitores técnicos quanto por decisores. Manter domínio, GitHub Pages e ferramentas gratuitas; evitar dependências desnecessárias. Preservar a voz autoral e não inventar credenciais, resultados ou serviços.

## E00 — auditoria
**Estado: auditoria de código concluída; verificação pública e métricas pendentes.**
- Repositório público, HTML/CSS estático, CSS compartilhado, sem framework geral; fontes Quarto específicos do livro.
- GitHub Pages publica main conforme README; último workflow de deploy registrado concluído com sucesso em 02/10/2026 (https://github.com/riscotta/riscotta.github.io/actions/runs/37003992141). Isso não comprova disponibilidade atual do domínio.
- CNAME: ricardoscotta.com.br. Sitemap contém nove URLs, todas correspondentes às páginas HTML existentes; robots.txt permite rastreamento e aponta para sitemap. 404 tem noindex.
- As nove páginas têm título, meta description, viewport, idioma pt-BR e h1; não foram encontrados canonical, Open Graph, dados estruturados ou imagens HTML nas páginas auditadas. A página inicial tem navegação Livros, Sobre, Errata, formulário Brevo e link LinkedIn. Não há área de estudos nem links diretos para GitHub na home. CSS tem media query para 760px; não foi efetuado teste visual em navegador.
- STATUS_E11.md confirma evolução editorial anterior aprovada, catálogo, privacidade, double opt-in e compatibilidade de URLs. Não modificar consentimento ou formulário sem necessidade; caso analytics seja adotado, avaliar privacidade antes.
- A tentativa de abrir domínio, www, robots, sitemap e riscotta.github.io pelo mecanismo de consulta não retornou conteúdo acessível; busca site: não retornou resultados. Não é prova de indisponibilidade ou desindexação. Verificar no navegador e Search Console, DNS/HTTPS/redirecionamentos se necessário; obter linha de base e PageSpeed antes da publicação. Corrigir esta pendência na E07/E08 e bloquear E09 até validar.
- Não há dados de tráfego ou acesso à Search Console verificados. Não prometer posições ou crescimento.

## Escopo e preservação
Manter /, /livros/, /livro/, /bayes-r-stan/, /bayes-r-stan/conteudo/, /bayes-r-stan/reproducibilidade/, /sobre/, /errata/, /privacidade/, CNAME, links Amazon, formulário Brevo e seus consentimentos, e compatibilidade com URLs divulgadas. Acrescentar /projetos/ e páginas individuais, /artigos/, /laboratorio/ e /contato/ conforme arquitetura E01. Preservar fontes Quarto.
Catálogo inicial: mortalidade SP 0–74, PNAD Contínua I, cães raça/F5, IOM Missing Migrants, laboratório Baseball hierárquico. O README de https://github.com/riscotta/bayes-stan-r distingue 21 estudos aplicados e 12 laboratórios. As rotas são candidatas, não homologação. Cada página deve informar problema, fonte, método, resultados delimitados, limitações, nível de reprodução, direitos, código e relatório. Não redistribuir dados/derivados/imagens sem verificar direitos, nem confundir auditoria N2 com reexecução inferencial. Usar gráficos reais somente quando autorizados; diagramas conceituais claramente rotulados. Foto e capa original dependem de material fornecido/autorizado pelo autor.

## Roadmap e critérios de aceite
| Etapa | Entrega e aceite | Estado |
|---|---|---|
| E00 | Inventário, base versionada, diagnóstico e pendências verificáveis | Código concluído; verificações externas pendentes |
| E01 | Arquitetura, públicos, navegação e posicionamento; preservar rotas | A iniciar |
| E02 | Protótipos desktop/mobile, identidade, imagens e componentes; aprovação do autor | A iniciar |
| E03 | Home responsiva, sem regressão de links e cadastro | A iniciar |
| E04 | Catálogo de estudos e laboratórios, links GitHub verificados | A iniciar |
| E05 | Cinco páginas iniciais, evidência e licenciamento por estudo | A iniciar |
| E06 | Livros, artigos, sobre e contato; aprovação do conjunto | A iniciar |
| E07 | SEO: títulos, descrições, canonical, sitemap, OG, dados estruturados adequados, links internos, alt, desempenho | A iniciar |
| E08 | Search Console e linha de base; monitoramento compatível com privacidade; registrar limitações | A iniciar |
| E09 | Testes desktop/mobile, acessibilidade, links, deploy, domínio e autorização explícita do autor antes do merge | A iniciar |
| E10 | README e procedimento de publicação/manutenção; registro final | A iniciar |

## Regras de execução
Uma etapa por vez; atualizar este registro e evidências; não alterar o repositório de estudos sem escopo próprio. Manter alterações isoladas na branch portfolio-v2, usar revisão por PR e não publicar antes do gate E09. Gates principais E02, E06 e E09. Evitar migração de framework sem benefício demonstrado. Testar HTML, links, sitemap, navegação teclado, mobile, formulário e visualizações. Medir SEO com impressões, cliques, CTR, consultas e páginas em janelas de 30/60/90 dias após linha de base. Não declarar execução, teste ou aprovação sem evidência.

## Referências
- https://github.com/riscotta/riscotta.github.io/blob/main/STATUS_E11.md
- https://github.com/riscotta/bayes-stan-r/blob/main/README.md
- https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- https://developers.google.com/search/docs/appearance/structured-data/profile-page
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap

## Próxima ação
E01: consolidar arquitetura e conteúdo da nova navegação. As pendências externas E00 não impedem o planejamento, mas devem ser encerradas antes da publicação.
