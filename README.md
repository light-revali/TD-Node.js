# TD TypeScript et création d'API avec node.js

## Description

Ce projet est le travail réalisé à la suite d'un TD présentant node.js et la création d'API en TypeScript avec nodemon.

---

## Outils utilisés

- Visual Studio Code (ajout des fichiers et réalisation du code)
- Nodemon (redémarrage automatique du serveur à chaque modification de fichier)
- Langages TypeScript et JavaScript (plus précisément JavaScript Object Notation) utilisés (extensions .ts et .json)
- Postman (réalisation des requêtes Post, Get et Put)
- Express (Framework pour utilsier l'API)
- SQLite (base de données)

---

## Fonctionnement

1. Téléchargez les fichiers du dépôt


2. Ouvrez l'invite de commande Windows


3. Rendez vous dans le dossier du dépôt à l'aide des commandes ```cd```


4. Lancez le serveur en mode développement à l'aide de la commande ```npm run dev```. Si tout est réalisé correctement, vous devriez avoir l'affichage suivant : 
<img width="1283" height="304" alt="image" src="https://github.com/user-attachments/assets/88ff3a03-9c5f-46aa-b01a-a36823062622" />


5. Lancez l'application Postman (téléchargez là au prélable si ce n'est pas déjà fait)


6. Créez une nouvelle requête (petit + en haut de la fenêtre)


7. Choisissez le type de requête ```GET``` et entrez la ligne suivante juste à côté : ```http://localhost:4000/users```, puis cliquez sur ```Send```. Si tout est réalisé correctement, vous devriez avoir l'affichage suivant : 
<img width="1750" height="420" alt="image" src="https://github.com/user-attachments/assets/877d2e76-69e5-4859-a6e9-403d62d9056f" />


8. Pour ajouter un utilisateur dans la base de données, changez le type de requête en requête ```POST```, allez ensuite dans l'onglet ```Body``` et entrez les données de la manière suivante :
<img width="1753" height="354" alt="image" src="https://github.com/user-attachments/assets/a70a59f9-3ea7-4c05-82e1-38d3ef8f0d92" />


9. Cliquez ensuite sur ```Send```. Si tout est réalisé correctement, vous devriez avoir l'affichage suivant :
<img width="516" height="248" alt="image" src="https://github.com/user-attachments/assets/74a9e338-a646-4836-a219-2280987a84c0" />


10. Pour effacer un utilisateur de la base données, changez le type de requête en requête ```DELETE```, puis modifiez l'URL en rajoutant un ```/``` suivi de l'identifiant de l'utilisateur que vous souhaitez supprimer, puis cliquez sur ```Send``` :
<img width="1742" height="278" alt="image" src="https://github.com/user-attachments/assets/46c07c6d-9acd-4b5e-b960-1582058b66b6" />


11. Enfin, si vous avez terminé, pour éteindre le serveur, faites ```CTRL + C``` dans l'invite de commande Windows et entrez ```O``` pour confirmer.
---

## Arborescence

```
api-node-ts/
│
├── tsconfig.json
├── package-lock.json
├── package.json
├── nodemon.json
├── database.sqlite
├── .env
│
├── node_modules/
│
└── src/
    ├── index.ts
    │
    ├── routes/
    │   └── user.routes.ts
    │
    ├── models/
    │   └── user.model.ts
    │
    ├── controller/
    │   └── user.controller.ts
    │
    └── config/
        └── database.ts
```
