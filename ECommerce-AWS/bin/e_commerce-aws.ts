#!/usr/bin/env node
import * as cdk from "aws-cdk-lib";
import { ProductsAppStack } from "../lib/productsApp-stack";
import { EcommerceApiStack } from "../lib/ecommerceApi-stack";

const app = new cdk.App();

// Conta e região vêm do perfil configurado no terminal (aws configure)
const env: cdk.Environment = {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
};

// Tags para achar os custos do projeto no billing da AWS
const tags = {
    cost: "ECommerce",
    team: "MarceloHOPV",
};

// Stack com as Lambdas de produtos
const productsAppStack = new ProductsAppStack(app, "ProductsApp", {
    env,
    tags,
});

// Stack da API, que recebe a Lambda da stack de produtos
const eCommerceApiStack = new EcommerceApiStack(app, "ECommerceApi", {
    productsFetchHandler: productsAppStack.productsFetchHandler,
    env,
    tags,
});
eCommerceApiStack.addDependency(productsAppStack); // a API só sobe depois das Lambdas
