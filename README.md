# Site Sorria Lucas

Site estático em HTML, CSS e JavaScript, sem dependências.

## Editar e publicar

- Textos, tratamentos, equipe, horários e depoimentos: `tools/conteudo.mjs`
- Estrutura das páginas: `tools/build.mjs`
- Depois de qualquer alteração (inclusive no CSS ou JS): `node tools/build.mjs`

Os arquivos `.html`, `sitemap.xml`, `robots.txt` e `site.webmanifest` são gerados. Não edite à mão.

Para publicar, envie para a raiz da hospedagem tudo, menos `tools/`, `README.md` e `.git`.
O `.htaccess` vale para Apache/LiteSpeed.

Para visualizar no computador, dê dois cliques em `ver-site.bat` (precisa do Python). Abrindo os arquivos direto, o Chrome guarda um zoom diferente para cada página.

## Pendências antes de publicar

- [ ] CRO e sobrenome de Marcelo, Juliana, Larissa e Guilherme
- [ ] Confirmar se o Dr. Pablo (site anterior) saiu da equipe
- [ ] Informar se há outros profissionais na equipe
- [ ] Revisão dos textos clínicos pela Dra. Mayara
- [ ] Novos depoimentos (há 2 espaços reservados; remova os que sobrarem)
- [ ] Confirmar o bairro: o site antigo dizia "Cidade Nova", a ficha do Google diz "Centro"
- [ ] Fotos novas
- [ ] As fotos do topo de Implante, Protocolo, Ortodontia, Lentes, Canal e Clareamento foram geradas por IA: aprovar o uso com a responsável técnica
- [ ] Não enviar os PNGs originais de `assets/img/` (o site usa os `.webp`)
- [ ] **Unidade 2:** o vídeo apresenta Matriz e Unidade 2, mas o site só informa um endereço. Confirmar endereço, horários e telefone
- [ ] Profissionais que aparecem no vídeo e não estão na equipe
- [ ] Não enviar `assets/video/video.mp4` (original); o site usa `sorria-lucas-apresentacao.mp4`
- [ ] Logotipo em vetor (SVG/PDF); o atual tem apenas 250 px de largura

## Depois de publicar

- Enviar `sitemap.xml` no Google Search Console
- Testar o clique no WhatsApp no Google Ads (conversão) e no Analytics
- Manter nota e total de avaliações atualizados (`clinica.google` em `conteudo.mjs`)
