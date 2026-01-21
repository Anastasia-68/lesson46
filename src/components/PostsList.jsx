import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchData } from '../redux/asyncActions/fetchData';
import { deletePost } from '../redux/slices/postsSlice';

const PostsList = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.posts);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchData());
  }, [status, dispatch]);

  return (
    <div className="container">
      <header style={{ borderBottom: '2px solid #eee', marginBottom: '20px' }}>
        <h1> Управление постами</h1>
        <button 
          className="refresh-btn"
          onClick={() => dispatch(fetchData())}
          style={{ 
            backgroundColor: '#3b82f6', color: 'white', border: 'none', 
            padding: '10px 20px', borderRadius: '6px', cursor: 'pointer',
            fontWeight: 'bold', marginBottom: '20px'
          }}
        >
          {status === 'loading' ? '⏳ Загрузка...' : '🔄 Обновить список'}
        </button>
      </header>
  
      {status === 'failed' && <p style={{ color: 'red' }}>Ошибка: {error}</p>}
  
      <div className="posts-grid">
        {items.map((post) => (
          <article key={post.id} className="post-card">
            <h3 style={{ color: '#1e293b', marginBottom: '10px' }}>{post.title}</h3>
            <p style={{ color: '#64748b', lineHeight: '1.6' }}>{post.body}</p>
            <button 
              onClick={() => dispatch(deletePost(post.id))}
              style={{ 
                backgroundColor: '#ef4444', color: 'white', border: 'none', 
                padding: '6px 12px', borderRadius: '4px', cursor: 'pointer',
                fontSize: '14px', marginTop: '10px'
              }}
            >
              Удалить локально
            </button>
          </article>
        ))}
      </div>
    </div>
  );
};

export default PostsList;