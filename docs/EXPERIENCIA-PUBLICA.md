# Posto Experience — experiência pública e conta

## Apresentação
Abra o início sem fazer login. O carrossel e os guias são conteúdo institucional, não ofertas ou dados de transações. As imagens de ambientação são ilustrativas e a identidade geral da interface é própria do produto; as artes fornecidas para a abertura trazem a marca Petrobras. Não há conta social, telefone, endereço, horário, campanha ou saldo inventado.

Ao abrir ou recarregar o Início, a arte circular “Energia que move o seu mundo!” aparece no centro. Em seguida, o quadrado orbital surge atrás dela, e o conjunto encolhe até o canto inferior direito em cerca de dois segundos. A página continua utilizável durante a abertura. Clique ou toque na logo fixa para rever a sequência; use Esc para encerrar. Se a imagem demorar, a logo aparece no canto quando estiver pronta, sem iniciar a sequência. Com redução de movimento, a logo fica estática no canto.

No Início, **Explorar portais** leva aos atalhos de check-in, carteira, benefícios e informações do posto. No cabeçalho, a marca aparece em tamanho reduzido.

## Configuração inicial pelo responsável
- O Supabase conectado já contém o estabelecimento com slug `posto-experience`. Mantenha esse identificador; altere `stores.name` para mudar o nome apresentado. `published` controla sua publicação.
- Até a entrega do painel do proprietário, configure os dados comerciais pelo editor de tabelas do Supabase com uma conta administrativa autorizada. Não é necessário mudar o código. Em `store_settings` ficam `logo_url`, `hero_url`, `tagline`, endereço, horários, telefone, descrição, lista de serviços e links HTTPS de contato. `splash_images` é um campo legado e não altera a arte da logo interativa do Início. Não coloque credenciais nessas colunas: elas são públicas.
- `instagram_url`, `whatsapp_url`, `maps_url`, `review_url` e `website_url` começam vazios. A página **O posto** só abre os endereços preenchidos. Um link de contato não autentica uma conta nem habilita a API de mensagens.
- Em `store_news`, associe a publicação ao posto. Preencha título, descrição, imagem/link opcionais, início e fim. O banco só entrega ao público itens publicados e vigentes. Os guias editoriais da home não são promoções.
- Publique em domínio com HTTPS. Mantenha fallback das rotas da aplicação para `index.html`. No Supabase Auth, habilite e-mail/senha, configure o Site URL e permita os destinos exatos de confirmação (`/`) e recuperação (`/senha`) do domínio final. Use SMTP autorizado para entregas reais. Não desative a confirmação apenas para apresentar o site.
- A primeira versão utiliza e-mail autenticado, inclusive para recuperação, mais telefone no perfil. Não envia SMS nem considera telefone verificado. Não é preciso vincular contas externas na apresentação.
- A PWA tem manifesto, ícones e fallback de rede. Os PNGs para instalação são gerados no prebuild/predev; o service worker só é registrado em produção. Não armazena respostas do Supabase em cache. A disponibilidade do comando de instalação depende do navegador; teste o site publicado fora do iframe da prévia.

## Conta e privacidade
O cadastro gera uma conta no Supabase Auth. Depois da autenticação, a adesão ao posto, o perfil e o primeiro histórico de consentimento são registrados em uma operação transacional e idempotente. Clientes não leem o perfil, a participação nem os pedidos de outros usuários. O frontend só possui a chave publicável. Sessões ficam no armazenamento de sessão do SDK usando IndexedDB; não há base de clientes local. A abertura da logo não grava preferências no navegador.

O cliente pode corrigir nome/telefone, recuperar a senha, sair, consultar termos, aceitar ou revogar marketing e solicitar exclusão. O histórico de consentimentos é gravado por trigger, não por gravação direta do cliente. Pedidos de exclusão ficam em `privacy_requests`, não apagam automaticamente registros. Até a entrega da área de gestão, o responsável deve acompanhar solicitações pendentes no editor administrativo, verificar a identidade e tratar retenção, revogação de sessões e exclusão conforme aplicável. Revise os textos legais com os dados do controlador antes de operar comercialmente.

## Verificações
Executado no banco, em transações revertidas sem manter usuários de teste: adesão repetida sem duplicar participante, criação dos aceites, alteração e revogação de marketing, pedido de exclusão e ausência de leitura por outra identidade. Conferidos RLS e privilégios de leitura das sete tabelas. Não equivale a um teste ponta a ponta do provedor de e-mail ou de navegadores.

Após publicar, cadastrar um e-mail de teste real, confirmar, entrar, corrigir o perfil, revogar consentimento, sair, recuperar a senha e solicitar exclusão. No Início, testar a sequência ao recarregar, o replay ao tocar na logo fixa, o encerramento com Esc e o modo com redução de movimento. Testar também a instalação em Android/iPhone, o layout desktop, os links profundos e o fallback offline. Testar a ausência de links externos antes de configurá-los.

## Limites desta entrega
Carteira com pontuação, QR de presença, compra validada e resgate dependem do módulo operacional da próxima parte. Não há créditos, descontos ou check-ins simulados. Painéis de gestão, relatórios, filas, WhatsApp Business e IA não estão ativos nesta parte.
