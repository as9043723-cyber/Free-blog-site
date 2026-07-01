import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

export default function Home({posts}) {
  return (
    <div style={{maxWidth: '700px', margin: '50px auto', padding: '20px', fontFamily: 'Arial'}}>
      <h1>🚀 Mera Free Blog</h1>
      {posts.map(post => (
        <div key={post.slug} style={{borderBottom: '1px solid #ccc', padding: '20px 0'}}>
          <h2>{post.frontmatter.title}</h2>
          <p>{post.frontmatter.date}</p>
          <p>{post.frontmatter.excerpt}</p>
        </div>
      ))}
    </div>
  )
}

export async function getStaticProps() {
  const files = fs.readdirSync('posts')
  const posts = files.map(filename => {
    const slug = filename.replace('.md', '')
    const markdown = fs.readFileSync(path.join('posts', filename), 'utf-8')
    const { data: frontmatter } = matter(markdown)
    return { slug, frontmatter }
  })
  return { props: { posts } }
}
