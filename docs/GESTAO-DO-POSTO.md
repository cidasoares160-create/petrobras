# Gestão do posto: entrada em operação

Na página inicial, use **Gestão do posto**. A entrada é pública, mas os dados e todas as alterações exigem sessão e permissão naquele estabelecimento. `/acompanhamento` abre diretamente a consulta mensal. Um revisor que entrar por `/gestao` também verá apenas o relatório. Não há senha padrão, gerador de dados de demonstração ou concessão de acesso ao primeiro cadastro.

## Primeiro proprietário

1. Crie a conta pelo fluxo normal, confirme o e-mail e saia da sessão no dispositivo da apresentação.
2. No Supabase Auth → Users, o responsável técnico confere a identidade e copia o UUID da conta correta. No editor SQL **administrativo**, substitua o marcador abaixo por esse UUID. Não execute com um e-mail ou UUID de exemplo. Confira o posto antes de confirmar.

```sql
insert into public.employees(store_id,user_id,role,active)
select id,'UUID-CONFERIDO'::uuid,'proprietario',true from public.stores where slug='posto-experience'
on conflict(store_id,user_id) do update set role=excluded.role,active=true;
```

3. Entre pelo botão da gestão. Para o caixa, use uma conta separada e a função `caixa` (ver `OPERACAO-DO-CLUBE.md`). Para suspender um vínculo, desative `active` na linha do funcionário **e do posto**. Não distribua credenciais do banco. Em um navegador compartilhado, encerre a sessão ao sair.
4. Em **Posto e acessos → Acompanhamento autorizado**, informe o UUID de outra conta e a validade, de até um ano. Compartilhe `/acompanhamento`. A revogação e a expiração são verificadas no backend a cada consulta; cada leitura do relatório fica registrada em `audit_logs`. O papel de revisor não concede caixa, contatos ou edição. Para testar só a consulta, não use uma conta com privilégios adicionais.

## Preparar o posto para apresentar

- Em **Posto e acessos**, personalize nome, logomarca autorizada, capa, três imagens de abertura, serviços, horários, descrição e canais. Use URLs HTTPS de mídia que você controla. Os links sociais começam vazios: não é necessário entrar no Instagram nem vincular um número para apresentar. A seção pública **O posto** mostra somente os links configurados.
- Defina a regra de pontos e os limites comerciais; depois cadastre **Benefícios** com custo, validade, condições e estoque. O clube não altera o preço do combustível. Em **Novidades**, salve publicações com datas, foto e link. O site público só mostra conteúdo habilitado e vigente.
- Em **Campanhas**, defina valor mínimo, multiplicador, período, custo estimado e participações por cliente. A compra registrada dentro do período, paga após o início, entra na melhor campanha elegível (maior multiplicador; desempate pela mais antiga). O bônus e a participação pertencem à mesma transação da compra. Alterações não recalculam o histórico. A campanha vigente aparece em Novidades, com link de compartilhamento. Para repetir uma ação em outro período e medir resultados separadamente, crie uma nova campanha.
- **Clientes** pesquisa nome/telefone e segmenta a base do posto. Os dados pessoais não são enviados ao relatório de acompanhamento. A lista não é autorização para contato promocional.

## Automação, consentimento e rotina

Em **Automações**, escolha inatividade, proximidade de benefício, meta de saldo, campanha ou aniversário. Aniversário usa apenas dia e mês, informados opcionalmente em Meu perfil. Inatividade considera a última compra ou o cadastro se nunca houve compra. A espera começa no mais recente entre cadastro do cliente e criação da regra. Uma regra pode ser pausada; editá-la invalida mensagens manuais pendentes daquela regra.

A rotina `posto-manutencao` está agendada em pg_cron a cada hora, minuto 17. Ela revisa elegibilidade, prepara até 500 mensagens por posto, inativa benefícios expirados, encerra tentativas oficiais sem confirmação e arquiva o relatório do mês anterior. A validade de campanhas, QRs e benefícios é conferida também na operação: não depende do próximo ciclo. Falhas por posto ficam em `message_logs`; verifique também `cron.job_run_details` em caso de falha no próprio agendador. A preparação pode ser acionada pela gestão sem aguardar o cron.

No máximo uma mensagem preparada por cliente a cada sete dias entre todas as regras; há ainda um teto por regra e cliente. O limite conta preparações, não apenas entregas. Não entram clientes sem consentimento ou com pedido de exclusão pendente. Revogar o consentimento cancela os itens manuais ainda abertos; o sistema não tem como retirar mensagens que já saíram para o provedor ou o texto aberto em um aplicativo externo. Cabe ao operador respeitar o descadastramento. Revise periodicamente solicitações pendentes em `privacy_requests` e aplique a política de retenção legal antes de remover dados.

**Fila e integrações** funciona sem API: filtre nomes, abra a conversa e confira o destinatário (telefone informado, não verificado). O botão apenas abre o WhatsApp. Só depois do envio confirme manualmente. Uma confirmação do operador não é confirmação de entrega. A fila exibe até 50 itens elegíveis e os 50 eventos mais recentes; o histórico persistido não é apagado por este limite.

## API oficial opcional (não implantada nem conectada na entrega)

Não configure tokens no frontend, em VITE_ ou em campos públicos. O conector `supabase/functions/club-whatsapp` precisa ser implantado no Supabase; o commit do site não implanta a função. Para este endpoint externo use `--no-verify-jwt`: o webhook valida HMAC e o processamento exige segredo próprio. O conector fica vinculado a um único posto/remetente por implantação.

1. Configure número e WABA na Meta, permissão de mensagens, template aprovado `pt_BR` com **um parâmetro de corpo: primeiro nome**, sem cabeçalho ou botão dinâmico. O texto enviado pela API é o template da Meta, não o texto livre do modo manual. Confira ambos e a autorização dos destinatários antes de ativar.
2. Em Secrets das funções, defina `WA_STORE_ID`, `WA_PHONE_NUMBER_ID`, `WA_ACCESS_TOKEN`, `WA_GRAPH_VERSION` (versão suportada, no formato `vNN.N`), `WA_APP_SECRET`, `WA_VERIFY_TOKEN` e `WA_WORKER_SECRET` aleatório e exclusivo. Use as credenciais server-side do ambiente Supabase. Nunca use a chave privilegiada no navegador.
3. Na Meta, configure o callback HTTPS `/functions/v1/club-whatsapp`, token de verificação correspondente e assinatura dos eventos `messages`. O GET valida o desafio; o POST valida assinatura sobre os bytes originais e confere o número. Sem webhook, “aceita” não se torna “entregue”.
4. Preencha **Template oficial aprovado** somente nas regras que devem usar API. Configure um agendador **de servidor** (segredo no cofre) para POST `/functions/v1/club-whatsapp/processar` com cabeçalho `x-worker-token: <segredo>`, por exemplo uma vez por minuto. Cada chamada reserva um item. Sem agendador ou credenciais não há envio. O cron interno **só prepara** a fila. Os operadores ainda podem usar modo manual para itens não reservados.
5. Valide com um destinatário autorizado. HTTP 429 volta à fila, com intervalo mínimo de uma hora e máximo de três tentativas. Timeout ambíguo não é repetido automaticamente para evitar duplicatas. Em falhas confira o histórico, os logs seguros da função e o painel da Meta. O painel mostra o último aceite real da API, nunca supõe conexão por haver uma URL de WhatsApp cadastrada.

**IA opcional:** implante `supabase/functions/club-insights` com autenticação e configure `OPENAI_API_KEY` e `CLUB_AI_MODEL` (modelo compatível com Chat Completions). O backend exige proprietário e envia apenas indicadores numéricos do mês; limite de uma síntese por posto a cada 15 minutos. Revise o resultado antes de qualquer decisão. Sem provedor, use as orientações determinísticas do relatório. Não há chat simulado, integração com PDV ou login social.

## Leitura e conferência do relatório

O mês segue o fuso do posto (`loyalty_rules.zone`). O atual é parcial. A soma em reais corresponde às compras **manualmente validadas**, não ao faturamento fiscal. Ativo = compra ou visita no período; recorrente = duas ou mais compras no mês; reativado = primeira compra do mês após ao menos 30 dias desde a anterior. Frequência = visitas / visitantes distintos. Variação da base é apresentada por novos cadastros. Benefícios pendentes descontam usos e expirações até o corte. O gráfico tem tabela diária acessível. Use Imprimir relatório para salvar PDF. O histórico arquivado não é recalculado; períodos sem arquivo são consultados diretamente nos eventos disponíveis.

**Verificado com transações de teste revertidas no banco conectado:** acesso do proprietário, bloqueio do caixa e de outro posto, relatório sem acesso do revisor a contatos, registro da consulta, exclusão de quem não consentiu, personalização e deduplicação da fila, cancelamento após revogação e bônus conciliado com o relatório. Verificadas também RLS nas tabelas públicas, ausência de permissão anônima na gestão e bloqueio dos RPCs de envio para o navegador. Não foram deixados clientes, compras ou campanhas fictícios.

**Homologação antes de operar:** entrar e sair com contas reais dos três papéis; confirmar e-mail e recuperação; publicar e pausar uma campanha; comparar uma compra e um resgate autorizados com o extrato e o resumo; abrir e confirmar uma mensagem manual apenas para contato de teste autorizado. Conferir navegação, tabelas, impressão e formulário no Chrome Android, Safari iPhone e desktop. Verificar ainda câmera, instalação da PWA e três aberturas em sessões distintas conforme os guias anteriores. Não houve teste em dispositivos físicos, build da prévia, disparo da Meta ou chamada real de IA neste ambiente.
