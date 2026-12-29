# Recevoir les messages du formulaire avec EmailJS (gratuit)

1. Crée un compte sur https://www.emailjs.com
2. **Email Services** → *Add New Service* → choisis Gmail et connecte ellatiehi06@gmail.com. Note le **Service ID**.
3. **Email Templates** → *Create New Template* :
   - *To Email* : ellatiehi06@gmail.com
   - *Reply To* : `{{from_email}}`
   - *Subject* : `Portfolio : {{subject}}`
   - *Content* : `De : {{from_name}} ({{from_email}})` puis `{{message}}`
   Note le **Template ID**.
4. **Account → General** : copie ta **Public Key**.
5. Dans le dossier du projet, copie `.env.example` en `.env` et colle les 3 valeurs.
6. Relance `npm run dev`, puis teste le formulaire.
7. Sur Vercel : *Settings → Environment Variables*, ajoute les mêmes 3 variables (VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY) et redéploie.
