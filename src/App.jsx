import { useEffect, useState } from "react"
import axios from 'axios';
import './App.scss'

function App() {
  const [posts, setPosts] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [formError, setFormError] = useState('')

  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const fetchPosts = async () => {
      try{
        setIsLoading(true)
        const res = await axios.get ('https://dummyjson.com/posts')
        setPosts(res.data.posts)
      } catch (e) {
        console.log('Ошибка при загрузке постов:', e);
      }finally {
        setIsLoading(false)
      }
    }
    fetchPosts();
  }, []);
  

  

  const handleAddPost = async (e) => {
    e.preventDefault();
    setSuccessMessage('');
    setFormError('');

    if (!title.trim() || !body.trim()) {
      setFormError('Пожалуйста, заполните оба поля: заголовок и текст поста.');
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await axios.post('https://dummyjson.com/posts/add', {
        title: title.trim(),
        body: body.trim(),
        userId: 1,
      });

      const newPost = {
        ...response.data,
        id: Date.now(),
      };

      setPosts([newPost, ...posts]);
      setSuccessMessage('Пост успешно создан!');

      setTitle('');
      setBody('');

      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Ошибка при создании поста:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeletePost = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  

  return (
    <div className="container">
        <h1>Лента постов</h1>
        <form className="post-form" onSubmit={handleAddPost}>
          <h2>Создать новый пост</h2>
          {formError && <p className="message error">{formError}</p>}
          {successMessage && <p className="message success">{successMessage}</p>}

          <div className="form-group">
            <input 
              type="text"
              placeholder="Загаловок поста"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={isSubmitting} 
            />
          </div>

          <div className="form-group">
            <textarea 
              placeholder="Текст поста..."
              rows="4"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              disabled={isSubmitting} 
            />
          </div>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Отправка...' : 'Отправить'}
          </button>
        </form>

        <div className="search-bar">
          <input 
            type="text"
            placeholder="Поиск по заголовку"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)} 
          />
        </div>

        {isLoading ? (
        <div className="loader">Загрузка постов...</div>
      ) : (
        <div className="posts-list">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <div key={post.id} className="post-card">
                <div className="post-header">
                  <h3>{post.title}</h3>
                  <button
                    className="delete-btn"
                    onClick={() => handleDeletePost(post.id)}
                    title="Удалить пост"
                  >
                    Удалить
                  </button>
                </div>
                <p>{post.body}</p>
              </div>
            ))
          ) : (
            <p className="empty-text">Посты не найдены.</p>
          )}
        </div>
      )}
    </div>
  )
}

export default App
