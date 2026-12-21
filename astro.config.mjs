// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';

const repository = 'https://github.com/A1exsandro/cloud-native-lab-guide';

// https://astro.build/config
export default defineConfig({
  site: 'https://lab.nst.art.br',
  // The build output is plain static files, served by nginx.
  output: 'static',
  integrations: [
    starlight({
      // Fails the build on a broken internal link (page or heading anchor).
      plugins: [starlightLinksValidator()],
      title: 'Cloud Native Lab Guide',
      description:
        'Build a small cloud native platform on AWS with Kubernetes, step by step: what to do and why.',
      social: [{ icon: 'github', label: 'GitHub', href: repository }],
      components: {
        // Adds the tested lab release under the title (ADR-0003).
        PageTitle: './src/components/PageTitle.astro',
      },
      editLink: { baseUrl: `${repository}/edit/develop/` },
      sidebar: [
        {
          label: 'Start here',
          items: [{ autogenerate: { directory: 'start' } }],
        },
      ],
    }),
    // React is only used for interactive islands such as the 3D scenes.
    react(),
  ],
});
