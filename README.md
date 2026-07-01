import Head from 'next/head'

export default function Home({posts}) {
  return (
    <>
      <Head>
        <title>Free Blog Site - 0 Investment Me Blog Banao</title>
        <meta name="description" content="Free Blog Site - Vercel pe free hosting, Google AdSense ready, mobile friendly, SEO optimized. 2 min me blog start karo, paise kamao." />
        <meta name="keywords" content="free blog, blog banaye paise kamaye, vercel blog, nextjs blog, adsense blog, free website" />
        <meta name="author" content="Bapu" />
      </Head>
      
      <div style={{maxWidth: '700px', margin: '50px auto', padding: '20px', fontFamily: 'Arial'}}>
        <h1>🚀 Free Blog Site</h1>
        {posts.map(post => (
          <div key={post.slug} style={{borderBottom: '1px solid #ccc', padding: '20px 0'}}>
            <h2>{post.frontmatter.title}</h2>
            <p>{post.frontmatter.date}</p>
            <p>{post.frontmatter.excerpt}</p>
          </div>
        ))}
      </div>
    </>
  )
}
