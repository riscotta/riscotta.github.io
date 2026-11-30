# Portfólio Estatístico Digital — Ricardo Scotta

Site autoral de estatística aplicada, modelagem, livros e artigos. Produção em [ricardoscotta.com.br](https://ricardoscotta.com.br/), pelo GitHub Pages a partir de `main`. O site usa HTML, CSS e um script próprio para a curva conceitual da home. O [repositório de estudos](https://github.com/riscotta/bayes-stan-r) mantém códigos, relatórios e documentação científica.

| Área | Endereço |
| --- | --- |
| Projetos e laboratório | `/projetos/`, `/laboratorio/` |
| Livros e versão técnica | `/livros/`, `/livro/`, `/bayes-r-stan/` |
| Artigos e atualizações | `/artigos/`, `/#atualizacoes` |
| Institucional | `/sobre/`, `/contato/`, `/errata/`, `/privacidade/` |

## Revisão local

Execute a partir da raiz do repositório e abra [http://127.0.0.1:8000/](http://127.0.0.1:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Cada endereço corresponde a um diretório com seu `index.html`. `assets/css/portfolio.css` estiliza as páginas do portfólio e `assets/css/site.css` atende as páginas editoriais anteriores. O formulário Brevo precisa de internet. Os arquivos fonte do livro em `bayes-r-stan/_source/` mantêm o fluxo próprio do Quarto.

## Acrescentar conteúdo

1. Para um estudo, crie um caminho estável em `projetos/` ou `laboratorio/` usando uma página atual como referência. Inclua pergunta, fonte, método, conclusão delimitada, limitações, evidência de reprodução e direitos, com links para código e relatório. Confira o inventário de proveniência antes de incorporar dados ou figuras.
2. Acrescente a entrada ao catálogo correspondente. A home destaca uma seleção de estudos. Use os links públicos do GitHub e mantenha a fonte de referência no repositório de estudos. Para um artigo já publicado, inclua em `artigos/index.html` título, data, tema, veículo, resumo próprio e link original.
3. Atualize títulos, descrições, canonical e Open Graph. Adicione a URL canônica absoluta ao `sitemap.xml` quando houver página nova. Preserve as rotas divulgadas, incluindo `/livro/`, a versão técnica, `/#atualizacoes` e `/privacidade/`.
4. Revise a página e o catálogo com teclado, em desktop e mobile. Teste CSS, links, fragmentos e o sitemap. Se a mudança alcançar cadastro, verifique o iframe, o consentimento, a política e o recebimento do double opt-in com caixa autorizada.

## Publicação e acompanhamento

Abra um PR a partir de uma branch de trabalho, revise o diff e os testes e integre a `main` com a autorização aplicável. O GitHub Pages publica o conteúdo integrado. Preserve o CNAME do domínio e as regras de descoberta em `robots.txt`. Confirme o workflow do commit e valide o domínio, a página nova, as rotas anteriores afetadas e o sitemap. Para regressão em produção, registre a evidência e prepare uma reversão pelo GitHub.

- [Controle da versão 2.0](PORTFOLIO_V2.md)
- [Medição pós-publicação](docs/portfolio-v2/E08.md)
- [Registro de publicação e testes](docs/portfolio-v2/E09.md)
