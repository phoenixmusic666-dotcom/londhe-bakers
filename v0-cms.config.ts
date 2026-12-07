import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    products: defineCollection({
      label: 'Bakery products',
      schema: z.object({
        name: z.string().min(1),
        category: z.enum(['Toast', 'Khari', 'Cookies']),
        weight: z.string().min(1),
        price: z.number().nonnegative(),
        image: fields.image(),
        imageAlt: z.string().min(1),
        sortOrder: z.number().int().nonnegative(),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
  },
})
