# Deploy memory — douzoute

## Infra
- Repo : ArthurBarre/portfolio (public)
- Namespace : douzoute — Deployment : web
- Image : ghcr.io/arthurbarre/douzoute:<sha git>
- Domaine : https://douzoute.arthurbarre.fr
- Manifests : k8s/app.yaml — CI : .github/workflows/deploy.yml
- Build : secrets GitHub VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY passés en build-args.
  Le projet Supabase floxmtwzedgiybtkaroz n'existe plus (NXDOMAIN au 2026-12-08) : la liste des projets est vide.

## Mise à jour (prochains /deploy)
1. `git push` sur main → GitHub Actions build + déploiement automatique
   (ou `gh workflow run deploy.yml` pour relancer sans commit)
2. `gh run watch` puis `curl -I https://douzoute.arthurbarre.fr`
3. Si k8s/app.yaml a changé : `kubectl --kubeconfig ~/dev/perso/proxmox/vps/kubeconfig.yaml apply -f k8s/app.yaml`

## Déjà fait — NE PAS refaire
Dockerfile, repo GitHub, k8s/app.yaml, workflow, DNS (2026-12-08).
Clé + secrets CI : à lancer par Arthur (setup-ci-deploy-key.sh) si absents.
