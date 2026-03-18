import { useEffect, useState } from "react"
import axios from "axios"
import styles from "./Request.module.css"

const Request = () => {

  const [posts, setPosts] = useState([])
  const [title, setTitle] = useState("")
  const [body, setBody] = useState("")
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState("")

  const getPosts = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/posts")
      setPosts(res.data.posts)
    } catch (error) {
      console.log("Ошибка GET:", error)
    }
  }

  useEffect(() => {
    getPosts()
  }, [])

  const addPost = async (e) => {
    e.preventDefault()

    if (!title || !body) {
      alert("Заполни поля")
      return
    }

    try {
      setLoading(true)

      const res = await axios.post("https://dummyjson.com/posts/add", {
        title,
        body,
        userId: 1
      })

      console.log("POST:", res.data)

      alert("Пост добавлен")

      setPosts(prev => [res.data, ...prev])

      setTitle("")
      setBody("")

    } catch (error) {
      console.log("Ошибка POST:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(search.toLowerCase())
  )

  const deletePost = (id) => {
    setPosts(prev => prev.filter(post => post.id !== id))
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Posts</h2>
      <input className={styles.input}
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <form onSubmit={addPost}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <button
          className={`${styles.button} ${loading ? styles.buttonDisabled : ""}`}
          disabled={loading}
        >
          {loading ? "Loading..." : "Add post"}
        </button>
      </form>

      {filteredPosts.map(post => (
        <div className={styles.post} key={post.id} style={{ border: "1px solid gray", margin: "10px 0", padding: "10px" }}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
          <button
            className={`${styles.button} ${styles.delete}`}
            onClick={() => deletePost(post.id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}

export default Request