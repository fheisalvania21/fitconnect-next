import { useState } from 'react'
import Head from 'next/head'

export default function Home() {
  const [members, setMembers] = useState([])
  const [name, setName] = useState('')
  const [goal, setGoal] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!name || !goal) return
    setLoading(true)
    setMembers([...members, { name, goal }])
    setName('')
    setGoal('')
    setLoading(false)
  }

  return (
    <>
      <Head>
        <title>FitConnect</title>
      </Head>

      <div style={{ fontFamily: 'Segoe UI, sans-serif', background: '#f9fafb', minHeight: '100vh' }}>
        <nav style={{ background: 'white', padding: '1rem 2rem', borderBottom: '1px solid #e5e7eb' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#16a34a' }}>FitConnect</div>
        </nav>

        <section style={{ textAlign: 'center', padding: '5rem 2rem', background: '#f0fdf4' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem' }}>Connect. Move. Grow.</h1>
          <p style={{ fontSize: '1.2rem', color: '#6b7280' }}>A social platform for fitness lovers to share their journey, find accountability partners, and grow together.</p>
          <button style={{ background: '#16a34a', color: 'white', border: 'none', padding: '0.75rem 2rem', borderRadius: '8px', fontSize: '1rem', cursor: 'pointer', marginTop: '1.5rem' }}>
            Join the Community 💪
          </button>
        </section>

        <section style={{ maxWidth: '500px', margin: '3rem auto', padding: '2rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>Create Your Profile</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ display: 'block', width: '100%', padding: '0.75rem', marginBottom: '1rem', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '1rem' }}
            />
            <input
              type="text"
              placeholder="Your fitness goal"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              style={{ display: 'block', width: '100%', padding: '0.75rem', marginBottom: '1rem', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '1rem' }}
            />
            <button type="submit" disabled={loading} style={{ background: '#16a34a', color: 'white', border: 'none', padding: '0.75rem 2rem', borderRadius: '8px', fontSize: '1rem', cursor: 'pointer', width: '100%' }}>
              {loading ? 'Joining...' : 'Join FitConnect 💪'}
            </button>
          </form>
        </section>

        {members.length > 0 && (
          <section style={{ padding: '2rem', textAlign: 'center' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Community Members 🏅</h2>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              {members.map((member, index) => (
                <div key={index} style={{ background: 'white', borderRadius: '12px', padding: '1.5rem', width: '200px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
                  <div style={{ fontSize: '2.5rem' }}>👤</div>
                  <h3>{member.name}</h3>
                  <p style={{ color: '#16a34a', fontSize: '0.9rem' }}>🎯 {member.goal}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}