import React, {useEffect, useState} from 'react'
import axios from 'axios'

const API = 'http://localhost:8000/api'

function Comment({c, level=0}){
  return (
    <div style={{marginLeft: level*16, borderLeft: '1px solid #eee', paddingLeft:8}}>
      <div><strong>{c.author.username}</strong> · {c.like_count} likes</div>
      <div>{c.content}</div>
      {c.replies && c.replies.map(r => <Comment key={r.id} c={r} level={level+1} />)}
    </div>
  )
}

export default function App(){
  const [posts, setPosts] = useState([])
  const [leaders, setLeaders] = useState([])

  useEffect(()=>{
    axios.get(API + '/posts/').then(r=>setPosts(r.data))
    axios.get(API + '/leaderboard/').then(r=>setLeaders(r.data))
  },[])

  return (
    <div style={{display:'flex',gap:20,padding:20}}>
      <div style={{flex:2}}>
        <h2>Feed</h2>
        {posts.map(p=> (
          <div key={p.id} style={{border:'1px solid #ddd', padding:12, marginBottom:12}}>
            <div><strong>{p.author.username}</strong> · {p.like_count} likes</div>
            <div>{p.content}</div>
            <div style={{marginTop:8}}>
              {p.comments.map(c => <Comment key={c.id} c={c} />)}
            </div>
          </div>
        ))}
      </div>
      <div style={{width:300}}>
        <h3>Top 5 (24h)</h3>
        <ol>
          {leaders.map(u => <li key={u.id}>{u.username} — {u.karma}</li>)}
        </ol>
      </div>
    </div>
  )
}
