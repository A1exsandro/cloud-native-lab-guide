import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        // ADR-0003: the cloud-native-lab release a chapter was tested with.
        lab: z
          .string()
          .regex(/^v\d+\.\d+\.\d+$/, 'lab must be a cloud-native-lab release tag, for example v0.1.0')
          .optional(),
      }),
    }),
  }),
};
