# DMMA V1.0.0
1. Create a public GitHub repository named dmma.
2. Upload the contents of this folder (not the enclosing folder), preserving icons/.
3. Settings > Pages > Deploy from a branch > main > /(root) > Save.
4. Open the HTTPS URL shown by Pages after deployment.
5. Edit config.js to add existing HTTPS deployment URLs. Existing systems retain their own authentication. Never add credentials or private data to this repository.
6. Android Chrome: browser menu > Install app / Add to Home screen. iPhone Safari: Share > Add to Home Screen.
7. Test offline after first successful online load. Only the public dashboard shell is cached.
Central login, actual notifications and backend integration are not implemented. Icons are provisional. For updates change CACHE version in sw.js. GitHub Pages is public hosting; never expose confidential data. Test on real devices before production.
