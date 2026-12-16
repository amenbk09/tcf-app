# tcf-app

Application personnelle de révision du TCF Canada.

- `index.html` : l'application. Les copies, photos et corrections restent sur le téléphone ; une copie ou une photo n'est envoyée au correcteur que pour être lue ou corrigée.
- `relais/` : le correcteur, à déployer sur Cloudflare Workers (dossier racine `relais`, secret `CODE_ACCES`). Tests : `npm test` dans `relais/`.
