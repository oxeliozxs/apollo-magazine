# Apollo Magazine — version éditoriale v2

Next.js 14 / React / TypeScript / Tailwind. La page française est à `/`, l'anglaise à `/en`. Les deux utilisent le même composant `components/EditorialHome.tsx`.

## Publier un nouveau numéro

1. Dépose la couverture officielle (idéalement portrait, pleine page et sans marges) dans `public/` : par exemple `issue-43.webp`.
2. Dans `lib/data.ts`, ajoute une nouvelle entrée dans `issues` : numéro, titre FR/EN, saison FR/EN, résumé FR/EN, couleur d'accent, chemin de couverture, date de publication et URL du point de vente vérifiée.
3. Les numéros sont triés par numéro décroissant. Le plus récent occupe automatiquement la Hero, tous les autres constituent les archives.
4. Lance `npm run build` et vérifie les deux langues sur mobile et desktop.
5. Commits sur une branche de preview puis fusion dans `main` après validation. Vercel redéploie si son intégration Git est configurée.

**À compléter avant mise en production :** couverture officielle et titre définitif du N°42, résumé validé et destination d'achat directe ; confirmer le domaine suisse et ses DNS. Le bouton actuel dirige vers la catégorie Presse masculine de Journaux.fr, où le N°42 a été annoncé. Il ne garantit pas la disponibilité. Les anciens numéros n'affichent pas de bouton de vente non vérifié.

Le formulaire de newsletter simulé n'est plus affiché : le site dirige vers le compte Instagram mentionné dans l'ours de l'édition 38. Confirmer les mentions légales et les informations de contact auprès de l'éditeur avant lancement.

## Développement

```sh
npm install
npm run dev
npm run build
```

Sources éditoriales et factuelles : ancien site Apollo Magazine, fiche Tarifspresse (positionnement de la revue), Direct-éditeurs (N°42 paru le 16/12/2026), ours du numéro 38 (Instagram). Les textes d'introduction sont des propositions éditoriales à valider, pas des citations de l'éditeur.
