# Stadium Wear — thème Shopify

Thème Dawn 16 personnalisé pour **Stadium Wear**, boutique de maillots de football
pour le marché marocain. Mobile-first, en français, tunnel d'achat court.

Boutique connectée : `stadiumwear-store.myshopify.com` (MAD, plan Basic).

---

## 1. Déployer le thème

Le dépôt **est** le thème : `assets/`, `config/`, `layout/`, `locales/`, `sections/`,
`snippets/` et `templates/` sont à la racine, comme l'attend Shopify.

### Option A — connexion GitHub (recommandée)

1. Admin Shopify → **Boutique en ligne → Thèmes → Ajouter un thème → Se connecter depuis GitHub**.
2. Sélectionner ce dépôt et la branche `claude/stadium-wear-shopify-maroc-2zvop5`.
3. Prévisualiser, puis **Publier** quand le rendu convient.

Une fois connecté, chaque push sur la branche met le thème à jour automatiquement.

### Option B — Shopify CLI

```bash
npm install -g @shopify/cli @shopify/theme
shopify theme dev   --store stadiumwear-store.myshopify.com   # aperçu local
shopify theme push  --store stadiumwear-store.myshopify.com --unpublished
```

> Le thème actuellement publié est **Balance**. Rien n'est écrasé tant que vous
> n'avez pas publié celui-ci.

---

## 2. Ce que contient le thème

### Sections sur mesure

| Fichier | Rôle |
| --- | --- |
| `sections/sw-promo-bar.liquid` | Bandeau promo en haut de page, fermable (mémorisé en `localStorage`) |
| `sections/sw-club-selector.liquid` | Sélecteur visuel par club (vignettes rondes cliquables) |
| `sections/sw-why-us.liquid` | « Pourquoi nous choisir » — 4 arguments avec icônes SVG intégrées |
| `sections/sw-reviews.liquid` | Avis clients — **reste vide tant qu'aucun avis réel n'est saisi** |
| `sections/sw-whatsapp-button.liquid` | Bouton WhatsApp flottant |
| `snippets/sw-sticky-atc.liquid` + `assets/sw-sticky-atc.js` | Barre « Ajouter au panier » fixe en bas d'écran sur mobile |
| `snippets/sw-icon.liquid` | Jeu d'icônes SVG inline (aucune requête réseau) |
| `assets/sw-custom.css` | Styles des sections ci-dessus, écrits mobile-first |

La barre d'ajout au panier ne gère aucun état propre : elle recopie l'état du vrai
bouton Dawn et lui transmet le clic. Le choix de taille, les règles de stock et la
gestion d'erreur continuent donc de passer par `<product-form>`.

### Page d'accueil (`templates/index.json`)

Dans l'ordre : bannière hero → Derniers arrivages → Notre sélection → Trouve ton club
→ Pourquoi acheter chez Stadium Wear → Avis clients → Newsletter.

### Fiche produit (`templates/product.json`)

Galerie avec miniatures (visibles aussi sur mobile), sélecteur de taille en boutons,
**stock réel affiché**, bouton d'achat, bandeau de réassurance (livraison / paiement à
la livraison / échange), description, puis trois onglets reliés aux pages statiques.

### Réglages de marque

- Locale par défaut : **français** (`locales/fr.default.json`).
- Palette : blanc / noir #0F1115, vert marocain #00693E pour le bandeau promo,
  rouge #C1272D pour les badges promo.
- Typo : Montserrat (titres) + Assistant (texte).
- Panier en tiroir (`cart_type: drawer`) pour raccourcir le tunnel.
- Réglages Stadium Wear dans **Personnaliser → Paramètres du thème → Stadium Wear** :
  numéro WhatsApp, message pré-rempli, liens vers les pages de réassurance.

---

## 3. Ce qui a déjà été créé sur la boutique

### 22 produits (en **brouillon**)

8 clubs + 1 kit enfant, tailles S/M/L/XL (6-14 ans pour l'enfant), SKU `SW-<CLUB>-<KIT>-<TAILLE>`.

| Club | Kits | Prix |
| --- | --- | --- |
| PSG, Real Madrid, FC Barcelone, Bayern Munich, Arsenal | domicile + extérieur + third | 300 DH (domicile) / 200 DH |
| Manchester United, Juventus, Wydad AC | domicile + extérieur | 300 DH (domicile) / 200 DH |
| Kit enfant Real Madrid (maillot + short) | domicile | 200 DH |

Le suivi de stock est **activé** sur chaque variante, avec une quantité à **0** :
aucune quantité n'a été inventée, à vous d'entrer le stock réel.

### Collections (publiées, alimentées par tag)

`tous-les-maillots` · `nouveautes` · `best-sellers` · `psg` · `real-madrid` ·
`fc-barcelone` · `bayern-munich` · `manchester-united` · `arsenal` · `juventus` ·
`wydad-ac` · `maillots-enfant`

Ce sont des collections automatiques : un nouveau produit tagué `club-psg` rejoint
la collection PSG tout seul.

### Pages statiques

`guide-des-tailles` · `livraison-et-delais` · `retours-et-echanges` ·
`contact-suivi-de-commande`

### Navigation

- **Menu principal** : Accueil / Tous les maillots / Par club (9 entrées) / Contact
- **Pied de page** : les 4 pages de réassurance

---

## 4. À faire avant d'ouvrir la boutique

Par ordre de priorité :

1. **Photos produits** — 3 à 4 par maillot : face, dos, détail du flocage, étiquette.
   C'est le point bloquant : sans photos, la boutique n'est pas vendable.
2. **Stock réel** — Produits → chaque variante → quantité disponible.
3. **Passer les produits en « Actif »** une fois photos et stock en place
   (Produits → tout sélectionner → Modifier les statuts).
4. **Numéro WhatsApp** — Personnaliser → Paramètres du thème → Stadium Wear.
   Format international sans « + » : `212XXXXXXXXX`.
5. **Remplacer les `[À CONFIRMER]`** dans les pages `livraison-et-delais`,
   `retours-et-echanges` et `contact-suivi-de-commande` : frais de livraison réels,
   délai de retour réel, lien WhatsApp.
6. **Logo** — Personnaliser → Paramètres du thème → Logo.
7. **Image du hero** — Personnaliser → page d'accueil → Bannière.
8. **Vignettes des clubs** — image de chaque collection, ou visuel par bloc dans la
   section « Trouve ton club ». À défaut, les initiales du club s'affichent.
9. **Politiques légales** — Paramètres → Politiques : Shopify génère les modèles
   CGV / confidentialité / remboursement.

### Applications à installer

| Besoin | Application | Note |
| --- | --- | --- |
| Paiement à la livraison | *Cash on Delivery (COD)* — ex. Releasit, EasySell | Indispensable au Maroc |
| Avis clients | Judge.me ou Loox | Gratuit au démarrage |
| Paiement en ligne | Shopify Payments n'est pas disponible au Maroc → CMI, ou PayPal en complément | À vérifier auprès de votre banque |

Le bouton WhatsApp est intégré au thème : inutile d'installer une application pour ça.

---

## 5. `data/products.csv`

Export au format import produits Shopify des 22 mêmes références (88 lignes de
variantes). Sert à modifier le catalogue en masse dans un tableur puis à le
réimporter (Produits → Importer), ou à recréer le catalogue sur une autre boutique.

La colonne `Image Src` est vide : ajoutez-y les URL de vos photos pour les importer
en une passe.

---

## 6. Choix volontairement écartés

Conformément au cahier des charges :

- **Pas de méga-menu par ligue/pays** — avec 22 références, un menu à 4 entrées est
  plus lisible. Les collections par ligue déjà présentes sur la boutique
  (La Liga, Premier League, Botola Pro) n'ont pas été supprimées mais ne sont pas
  reliées au menu.
- **Pas de compte à rebours** dans le hero tant qu'il n'y a pas de vraie promo
  limitée derrière.
- **Pas de faux avis** — la section Avis clients ne s'affiche que si vous y saisissez
  de vrais retours. Cinq avis authentiques valent mieux que vingt inventés, et les
  faux avis tombent sous le coup de la loi 31-08.
- **Pas de popup « 3 achetés = le 4e offert »** — à garder pour quand le catalogue
  justifiera l'achat multiple.
- La section « Notre sélection » remplace « Best-sellers » tant qu'il n'y a pas de
  ventes réelles. Renommez-la une fois les données disponibles.

---

## 7. Point à vérifier de votre côté

Les fiches produits décrivent la matière, la coupe et l'entretien, sans mentionner de
licence officielle ni de sponsor. Si vos maillots sont des répliques non licenciées,
gardez cette formulation ; s'ils sont sous licence, vous pouvez l'indiquer. C'est un
sujet à trancher avant d'ouvrir, pas après.

---

Basé sur [Dawn](https://github.com/Shopify/dawn) 16.0.0 (MIT).
