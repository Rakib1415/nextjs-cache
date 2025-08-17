import { Post } from "../page"

async function getPost(id: string) {
    const res = await fetch(`http://localhost:8000/posts/${id}`, {
      next: { 
        tags: ['posts', `post-${id}`] // Multiple tags
      }
    })
    return res.json()
  }
  
  async function getAllPosts() {
    const res = await fetch('http://localhost:8000/posts', {
      next: { tags: ['posts'] }
    })
    return res.json()
  }
  
  // Generate static params at build time
  export async function generateStaticParams() {
    const posts = await getAllPosts()
    
    return posts.map((post: Post) => ({
      id: String(post.id),
    }))
  }
  
  export default async function PostPage({
    params,
  }: {
    params: Promise<{ id: string }>
  }) {

    const { id } = await params
    const post = await getPost(id)
    
    return (
      <article>
        <h1>{post.title}</h1>
        <p>{post.description}</p>
      </article>
    )
  }