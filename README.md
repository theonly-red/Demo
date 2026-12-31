# Demo Website

Files: index.html, admin.html, api/ (2 functions), media/ (photos+video), package.json, vercel.json

## 1. GitHub par upload (laptop, browser se)
Repo kholo > Add file > Upload files > folder ke ANDAR ki saari files/folders drag karo
(index.html, admin.html, api, media, package.json, vercel.json, README.md) > Commit changes.
Vercel khud redeploy kar dega.

## 2. Vercel setup (sirf ek baar) - admin ke liye
1. Vercel project > Storage > Create Database > Blob > access: **Public** > project se Connect (BLOB_READ_WRITE_TOKEN khud ban jata hai).
2. Settings > Environment Variables > ADMIN_PASSWORD = apna password (Production sahit).
3. Deployments > latest > ... > Redeploy.

## 3. Use
`https://<aapka-site>/admin` kholo, password daalo, menu/gallery badlo, "Save & publish".
