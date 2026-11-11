import { execFileSync } from "node:child_process";
const banned=["es"+"crow","guaran"+"teed","risk-"+"free","held "+"safely","inve"+"st"];let output="";
try{output=execFileSync("git",["grep","-nEi",banned.join("|"),"--","index.html"],{encoding:"utf8"});}catch(error){if(error.status!==1)throw error;}
if(output.trim()){console.error(output);process.exit(1)}console.log("trust copy check passed");
