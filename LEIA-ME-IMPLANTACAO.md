# Centro de Saúde Marlene Werner — implantação

## Situação do pacote

Este pacote contém a adaptação local do PWA. Ele **não está conectado a nenhum Firebase** até que seja criado e configurado o projeto novo. O código foi deliberadamente isolado do projeto `app-manutencao-2169f`.

## 1. Criar o Firebase novo

1. No Firebase Console, crie um projeto exclusivo para o Centro de Saúde Marlene Werner.
2. Adicione um aplicativo Web e copie a configuração do SDK.
3. Ative Authentication > Email/senha.
4. Crie o banco Firestore em modo de produção.
5. Copie os campos da configuração Web para `config/firebase-config.js`.
6. Publique `firestore.rules` no Firestore Rules.
7. Em Authentication > Settings > Authorized domains, adicione o domínio onde o PWA será publicado.

Não copie os dados, usuários, regras ou credenciais do projeto Senac.

## 2. Criar o primeiro usuário de manutenção

1. Em Authentication > Users, adicione o usuário administrador com e-mail e senha.
2. Copie o UID gerado.
3. No Firestore, crie `usuarios/{UID}` com os campos:

```json
{
  "nome": "Administrador",
  "email": "EMAIL_DO_ADMINISTRADOR",
  "setor": "Manutenção",
  "unidade": "Centro de Saúde Marlene Werner",
  "perfil": "manutencao",
  "ativo": true
}
```

Substitua os valores de nome, e-mail e UID. Não use o UID como texto dentro do documento; ele é o ID do documento.

## 3. Publicar o PWA

O projeto é estático. Pode ser publicado em GitHub Pages ou hospedagem HTTPS equivalente. Configure a URL final no provedor e confirme que ela está nos domínios autorizados do Firebase. Depois da publicação, abra o endereço em navegador, entre com o usuário inicial e valide autenticação e Firestore.

## 4. Ativos e locais

A estrutura inicial inclui SS, térreo e 1º ao 8º andar. Os ambientes informados foram cadastrados como referências iniciais. Ambientes ainda desconhecidos permanecem genéricos para cadastro posterior. Lado A/B é uma referência complementar, não uma divisão de pavimento.

Os elevadores 1, 2 e 3 devem ser cadastrados como ativos individuais no módulo de ativos após o primeiro login autorizado. A lista inicial de referência está em `src/constants/locais.js`.

## 5. Histórico de intervenções

A página “Histórico de intervenções” registra serviços da equipe própria e de empresas terceirizadas sem criar uma OS operacional. Acesso permitido a Manutenção e Gerência. Registros são gravados na coleção `intervencoes`.

## 6. Push notifications

O Worker de notificações foi desassociado da configuração do Senac. Não publique `worker-push` até configurar um novo projeto Firebase, domínio de publicação, secrets e namespace KV próprios. O restante do PWA não depende do Worker para abrir e registrar OS.

## 7. Dados antigos do Senac

Este pacote não executa exclusão remota. Nenhuma chamada de exclusão foi feita no Firebase antigo. Para apagar dados do projeto anterior, use o Console/CLI do Firebase com acesso de proprietário e confira separadamente Firestore, Authentication, Storage, Realtime Database e serviços associados. A exclusão remota não pode ser feita a partir deste ZIP nem sem credenciais de acesso ao projeto.

## 8. Testes feitos neste pacote

- Verificação de sintaxe dos arquivos JavaScript.
- Verificação de referências locais do HTML e do cache do Service Worker.
- Busca por IDs e chaves do Firebase antigo nos arquivos operacionais.
- Verificação de que a inicialização falha de forma controlada enquanto a configuração Firebase estiver vazia.

A publicação e os testes reais de login/Firestore dependem da criação do novo projeto Firebase.
