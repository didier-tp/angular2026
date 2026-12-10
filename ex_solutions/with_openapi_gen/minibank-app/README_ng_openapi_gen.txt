Attention: le fichier ...-api.yaml doit comporter "application/son" plutôt que "*/*" comme type de contenu de reponse
-----
npm install ng-openapi --save-dev
npx ng-openapi -i ./openapi-contract/bank-api.yaml -o ./src/app/api

utilisation du code généré (dans src/app/app.config.ts):

import { provideDefaultClient } from './api/providers';

export const appConfig: ApplicationConfig = {
  providers: [
    provideDefaultClient({ basePath: 'https://api.example.com' })
  ]
};



================================================================

PREMIERE TENTATIVE avec autre générateur "ng-openapi-gen" --> "code pas très objet , pas lisible " :
----------------------------------------------------------------
