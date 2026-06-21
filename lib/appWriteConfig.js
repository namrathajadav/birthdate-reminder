import { Client,Account } from "appwrite";

var client=new Client();

client.setEndpoint('https://sfo.cloud.appwrite.io/v1');
client.setProject('6a3751b8001f015bcf5c');


export var account=new Account(client);





