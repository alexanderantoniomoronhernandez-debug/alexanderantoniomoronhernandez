import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Alexander Antonio Morón Hernández | Empresario Panameño',
      },
      {
        name: 'description',
        content:
          'Portafolio oficial de Alexander Antonio Morón Hernández, empresario panameño de 25 años con presencia internacional en Venezuela y Ucrania. Negocios internacionales, inversiones y expansión empresarial.',
      },
      {
        name: 'keywords',
        content:
          'Alexander-moron, Alexander Antonio Moron Hernandez, empresario panameño, negocios Venezuela Ucrania, Alexander Morón, empresario Chiriquí, negocios internacionales Panamá',
      },
      {
        name: 'author',
        content: 'Alexander Antonio Morón Hernández',
      },
      {
        property: 'og:title',
        content: 'Alexander Antonio Morón Hernández | Empresario Panameño',
      },
      {
        property: 'og:description',
        content:
          'Empresario panameño con presencia internacional en Venezuela y Ucrania. Negocios internacionales, inversiones y expansión empresarial.',
      },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        name: 'twitter:card',
        content: 'summary',
      },
      {
        name: 'twitter:title',
        content: 'Alexander Antonio Morón Hernández | Empresario Panameño',
      },
      {
        name: 'twitter:description',
        content:
          'Empresario panameño con presencia internacional en Venezuela y Ucrania.',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
