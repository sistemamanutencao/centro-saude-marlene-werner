# Validação técnica

O projeto foi adaptado a partir do PWA anterior, removendo o histórico Git e a documentação de evolução específica da antiga unidade. A camada Firebase agora lê exclusivamente `config/firebase-config.js`, cujo conteúdo inicial é intencionalmente inválido até receber os dados do novo projeto.

A nova coleção `intervencoes` foi adicionada às regras Firestore. A interface permite criar e consultar os 100 registros mais recentes para usuários de Manutenção e Gerência.

Limitações antes da entrada em produção: configurar o Firebase novo, criar o primeiro usuário administrador, publicar as regras e testar fluxos reais no domínio final. O Worker de push precisa de provisionamento separado.
