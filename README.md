# AWS Serverless E-commerce

Back-end serverless de um e-commerce na AWS, com a infraestrutura escrita em TypeScript usando AWS CDK. É o projeto onde estou estudando arquitetura orientada a eventos na AWS.

## O que já está pronto

- **API Gateway (REST)** com a rota `GET /products` e logs de acesso em JSON no CloudWatch
- **Lambda em Node.js 20** (`ProductsFetchFunction`), empacotada pelo `NodejsFunction` do CDK
- Duas stacks separadas e ligadas por props: `ProductsApp` (Lambdas de produtos) e `ECommerceApi` (API Gateway)

```
Cliente ──> API Gateway (/products) ──> Lambda ProductsFetchFunction
                  │
                  └──> CloudWatch Logs (logs de acesso)
```

## Próximos passos

- Tabela DynamoDB de produtos e o CRUD completo
- Serviço de pedidos com SNS e SQS
- Importação de arquivos pelo S3 com EventBridge

## Estrutura

```
ECommerce-AWS/
├── bin/e_commerce-aws.ts        # app CDK: cria as stacks
├── lib/productsApp-stack.ts     # Lambdas de produtos
├── lib/ecommerceApi-stack.ts    # API Gateway e logs
└── lambda/products/             # código das funções
```

## Como rodar

Precisa de uma conta AWS configurada no terminal (`aws configure`) e do Docker rodando, que o CDK usa para empacotar a Lambda.

```bash
cd ECommerce-AWS
npm install
npx cdk bootstrap      # só na primeira vez em cada conta/região
npx cdk deploy --all
```

Para apagar tudo da conta: `npx cdk destroy --all`.
