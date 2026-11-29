# Faeshyn

Site de Marius (Faeshyn), community manager Discord. L’accueil reprend la vitrine interactive (fenêtre Discord, courbe, bandeaux, services, diagnostic, loupe des serveurs, salon d’avis, contact) dans la palette navy, blurple et or. Le nom affiché est Faeshyn. Le courriel de contact est `contact@faeshyn.fr`.

## Lancer le site

```bash
npm install
npm run dev
```

Le serveur de développement écoute sur [http://127.0.0.1:43123](http://127.0.0.1:43123).

```bash
npm run build
npm start
```

## Ce que fait le site

- Accueil en français (`/`), repris sur `/en`
- Fenêtre Discord locale : changement de salon, messages qui s’écrivent, réponse du staff. Rien n’est envoyé à Discord
- Bandeaux qui ralentissent au survol et accélèrent au scroll, cartes qui s’inclinent, fond de points
- Diagnostic en 15 questions, score sur 100 et pistes à traiter
- Formulaire de contact et candidature staff : ils préparent un e-mail vers `contact@faeshyn.fr`, sans rien stocker
- Articles dans `/conseils`, recrutement dans `/staff`, liens dans `/liens`

Les logos et photos viennent de la vitrine publique d’origine. Les noms des communautés appartiennent à leurs titulaires.
