# Aashi’s MVM Reunion

## Open it on your device

Extract the ZIP and open `index.html` in Safari, Chrome, or another browser. Keep `assets` beside `index.html`. The site runs directly from the files. If the Google Fonts connection is unavailable, it uses system fonts.

## Publish with GitHub Pages

1. Create a GitHub repository and add the project files to its `main` branch. Put `index.html` at the repository’s top level, beside `styles.css`, `script.js`, `robots.txt`, `.nojekyll`, and `assets`.
2. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select **main** and **/ (root)**, then choose **Save**.
4. Open the site link that appears in **Settings → Pages** when publishing finishes.

## Optional contact link

To show a contact button after “Yes, milte hain!”, set `contactLink` near the top of `script.js` to a full HTTPS link for Instagram, WhatsApp, or another contact page. Leave it empty to keep the button hidden.

## About the school photo

The invitation loads the included photo only after the positive answer. On a public GitHub Pages site, anyone with the direct image link can open the file. The page asks search engines to exclude it from results. For a site published under a repository subfolder, crawlers look for `robots.txt` at the host root, so the page’s own indexing directive is the main signal.
