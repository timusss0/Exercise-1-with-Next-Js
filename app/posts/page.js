import Link from 'next/link'
import CardList from '../components/posts/CardList';
import ViewUserButton from '../components/posts/ViewUserButton';

const base_url = "https://jsonplaceholder.typicode.com/posts"

export default async function Posts() {
    const response = await fetch(base_url, {
        cache: "no-store"
    })
    const posts = await response.json()

  return (
    <>
    <p>{new Date().toLocaleTimeString()}</p>
    <h1 className="text-4xl font-bold">Posting page</h1>
    {posts.map((post) => {
        return (
        <CardList key={post.id}>
            <p>{post.id}</p>
            <p>{post.title}</p>
            <p>{post.body}</p>
            <ViewUserButton userId={post.userId}/>
        </CardList>
        )
    })}
    </>
  );
}

