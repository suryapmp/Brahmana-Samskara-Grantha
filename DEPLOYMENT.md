# Brahmana Samskara Grantha (ಬ್ರಾಹ್ಮಣ ಸಂಸ್ಕಾರ ಗ್ರಂಥ)
## Production Deployment & Hosting Manual (ವಾರ್ಷಿಕ ವಿಧಿ ಸಂಪೂರ್ಣ ಆತಿಥೇಯ ಮಾರ್ಗದರ್ಶಿ)

This application is built as a highly optimized, responsive **full-stack (React + Vite + Express + Gemini AI)** application. It utilizes a custom Express server (`server.ts`) to serve static client assets and securely proxy Gemini generative artificial intelligence requests without exposing secret API keys to the browser.

---

## 🛠️ Section 1: How the App is Packaged (ಸ್ಥಳೀಯವಾಗಿ ಪ್ಯಾಕೇಜಿಂಗ್ ವಿಧಾನ)

When you are ready to prepare this application for hosting, the build engine compiles the codebase into a standard, lightweight production binary and asset bundle.

### 1. Build Command
Run the following cmd in the project root:
```bash
npm run build
```
This commands performs **two major actions** in parallel:
- **Client Compile**: `vite build` translates all JSX/TSX React components, Tailwind styles, and interactive state systems into clean, minified, compressed static assets in the `dist/` folder.
- **Server Compile**: `esbuild server.ts --bundle --platform=node --format=cjs --packages=external --sourcemap --outfile=dist/server.cjs` bundles the entire Express backend and ESM imports into a single, self-contained CommonJS (`dist/server.cjs`) server file.

### 2. Standalone Start Command
To test or launch the production build locally/on a remote VPS:
```bash
npm run start
```
This boots up the production container by triggering:
```bash
node dist/server.cjs
```
This combined workflow completely bypasses Node's strict runtime ES module checks, drastically reduces cold start lookups on container platforms, and guarantees smooth hosting.

---

## 🌐 Section 2: Hosting & Deployment Environments (ಆತಿಥೇಯ ಆಯ್ಕೆಗಳು)

Below are the detailed steps for the 3 major recommended hosting architectures fit for this full-stack setup:

### 🚀 Option A: Google Cloud Run (Recommended & Scalable)
Since this container is fully configured to run behind web-ingress ports, Google Cloud Run is the most native, scalable, and zero-idle-cost environment.

1. **Install GCP CLI**: Ensure you have the `gcloud` command-line tool installed and logged in (`gcloud auth login`).
2. **Setup Project ID**: Configure your active GCP project:
   ```bash
   gcloud config set project YOUR_PROJECT_ID
   ```
3. **Trigger One-Command Deploy**: Run this in your root folder:
   ```bash
   gcloud run deploy brahmana-samskara-app --source . --port 3000 --allow-unauthenticated --region asia-southeast1
   ```
   *Cloud Run will read our package scripts, package the Node environment inside a secure container, bind to port 3000, and output a public secure HTTPS URL (the same format as your development instance) within minutes.*
4. **Environment Secrets**: Go to the Cloud Run Dashboard -> Edit & Deploy New Revision -> Variables, and add:
   - `GEMINI_API_KEY`: Your Google Gen AI API key to power Grantha AI.

---

### 💻 Option B: VPS Server hosting (Ubuntu / AWS EC2 / DigitalOcean)
If you are running a traditional virtual private server, you can use PM2 to manage the background lifecycle.

1. **Clone & Install**:
   ```bash
   git clone <your-repository-url>
   cd brahmana-samskara-app
   npm install
   ```
2. **Inject Secrets**: Create a `.env` file in the root:
   ```env
   PORT=3000
   NODE_ENV=production
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   ```
3. **Compile App**:
   ```bash
   npm run build
   ```
4. **Manage with PM2**:
   Ensure PM2 is installed globally (`npm install -g pm2`), then run:
   ```bash
   pm2 start dist/server.cjs --name "BrahmanaSamskara"
   ```
5. **Nginx Reverse Proxy**: Route external HTTP/HTTPS traffic to local port `3000` via `/etc/nginx/sites-available/default`:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       location / {
           proxy_pass http://127.0.0.1:3000;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```

---

### 🌩️ Option C: Render / Railway / Heroku (Simple Git-Push Deploy)
For developers who prefer fully managed git-based push-to-deploy services.

1. **Create App on Render/Railway**: Select "Web Service" and link your GitHub repository.
2. **Configure Settings**:
   - **Runtime**: `Node`
   - **Environment Variables**: Add `GEMINI_API_KEY` (secret) and set `NODE_ENV=production`.
   - **Build Command**: `npm run build`
   - **Start Command**: `npm run start`
   - **Port**: Bind port variable or let it default to `3000`. Render automatically listens to our custom port settings.

---

## 🔒 Section 3: Client-Only Alternative (Netlify / Vercel / GitHub Pages)
If you do not plan to use the live Gemini AI Chatbot or want the application to operate *exclusively in Smart Offline Mode*, you can compile it as a Client-Side Single Page Application (SPA) and host it on **Netlify** or similar platforms for free!

### 🗺️ Netlify Step-by-Step Settings
1. **Connect Repository**: Link your GitHub repository directly to your Netlify dashboard.
2. **Build Configurations**:
   - **Build Command**: `vite build`
   - **Publish Directory**: `dist`
3. **PWA & Redirect Support**: 
   - We have already created a `public/_redirects` file containing `/* /index.html 200`. Netlify automatically processes this during deployment to allow seamless client-side page refreshing on React custom views without raising 404 errors.
4. **Offline Capability**: Features including the **Ritual Calculator**, **Remembrance Calendar**, and **Priest POV Notes** will operate beautifully since they use browser-native capabilities (`localStorage` and client-side clocks)!

---
*Hari Om! May this guide serve to maintain the eternal dharma securely.*
