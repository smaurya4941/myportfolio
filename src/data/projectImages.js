// Finds cover images by file name: src/assets/projects/<slug>.webp (1600x900) and <slug>-sm.webp (800x450).
// Projects without a file get the generated cover in ProjectCover.jsx.
const files = import.meta.glob('../assets/projects/*.webp', { eager: true, query: '?url', import: 'default' })

const getFile = (name) => files[`../assets/projects/${name}.webp`]

export const getProjectImage = (slug) => {
  const large = getFile(slug)
  return large && { large, small: getFile(`${slug}-sm`) ?? large }
}
