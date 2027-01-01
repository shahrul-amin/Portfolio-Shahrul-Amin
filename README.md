# Portfolio - Shahrul Amin

My portfolio website. The projects and skills shown on it are stored in Supabase.

## Technology Stack

### Frontend

- React 19.0.0
- Vite 6.4.1
- TailwindCSS 4.0.9
- Three.js 0.188.0 (the 3D portrait, street, letter and travelling object)
- Lenis 1.2.3 (smooth scroll)
- Archivo variable font, self-hosted

### Backend

- Vercel Serverless Functions
- Supabase PostgreSQL
- RESTful API architecture

## Project structure

```
api/                 Vercel routes, one file each
server/              What the routes use
  endpoints/         Answer a request
  repositories/      Read from Supabase
src/
  main.jsx           Starts the app
  AppServices.js     Builds the shared objects and connects them
  content/           The text and data on the page
  domain/            Plain objects and rules, such as Project and Box
  application/       State, such as the contact form's status
  infrastructure/    The API, the form service and the browser
  presentation/      One folder per section: view, controller and styles
supabase/            SQL for the database
```

`domain` imports nothing from the other folders, and `application` imports nothing from `infrastructure` or `presentation`. React components only draw the page. Behaviour lives in controller classes, which extend `Controller` or `FrameController` in `src/presentation/core`.

The travelling 3D object lives in `src/presentation/companion`. Each section has a `CompanionSpot` that says which form the object takes there, and CSS decides where the spot is. The forms are in `companion/forms`.

The 3D parts extend `SceneController` in `src/presentation/three`. Three.js loads only when a 3D part comes near. Without WebGL, on a slow device, or when the visitor asks for less motion, the page shows the photo and a flat drawing instead.

## Installation

### Prerequisites

- Node.js 18+
- npm or yarn

### Setup

1. Clone the repository

```bash
git clone https://github.com/shahrul-amin/Portfolio-Shahrul-Amin.git
cd Portfolio-Shahrul-Amin
```

2. Install dependencies

```bash
npm install
```

3. Create environment file

```bash
cp .env.example .env.local
```

4. Configure environment variables in `.env.local`

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
```

5. Run development server

```bash
npm run dev
```

For full-stack development with API routes:

```bash
npm run dev:api
```

## Deployment

### Vercel

1. Push changes to GitHub
2. Import project in Vercel dashboard
3. Configure environment variables in Vercel project settings
4. Deploy automatically on push to main branch

### Build locally

```bash
npm run build
```

## Environment Variables

Required for production deployment:

- `SUPABASE_URL` - Supabase project URL
- `SUPABASE_ANON_KEY` - Supabase anonymous key

## License

Apache License 2.0 - See [LICENSE](LICENSE) file for details.

## Contact

Use the form on the site, or find me on:
- LinkedIn: [shahrulaminn](https://www.linkedin.com/in/shahrulaminn)
- GitHub: [@shahrul-amin](https://github.com/shahrul-amin)
