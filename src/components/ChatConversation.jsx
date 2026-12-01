import { useState } from 'react'
import { initialThreads } from '../data'
import { Header, Panel, Status } from './Shared'

function ThreadList({ threads, active, onSelect, admin }) {
  return <aside className={`thread-sidebar ${admin ? 'admin-thread-sidebar' : ''}`}>
    <h2>{admin ? 'Client Inquiries' : 'Support Threads'}</h2>
    {admin && <div className="search-box">⌕ <span>Search inquiries</span></div>}
    {threads.map((thread) => <button key={thread.id} className={`thread-item ${active.id === thread.id ? 'selected' : ''}`} onClick={() => onSelect(thread)}>
      <span className="thread-top"><b>#{thread.id}</b><Status>{thread.status}</Status></span>
      <span className="thread-description">{thread.subtitle}</span>
      <small>{thread.id === 'BK-1047' ? '2m Ago' : 'Yesterday'}</small>
    </button>)}
    {!admin && <button className="new-chat" onClick={() => onSelect({ id: 'NEW', status: 'Pending', subtitle: 'New support request', messages: [] })}>＋ New Chat Support</button>}
  </aside>
}

export default function ChatConversation({ admin = false, page }) {
  const [threads, setThreads] = useState(initialThreads)
  const [active, setActive] = useState(initialThreads[0])
  const [draft, setDraft] = useState('')

  function sendMessage(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    const current = threads.find((thread) => thread.id === active.id)
    if (current) {
      const updated = { ...current, messages: [...current.messages, { from: 'customer', text }] }
      setThreads(threads.map((thread) => thread.id === active.id ? updated : thread))
      setActive(updated)
    } else {
      const created = { ...active, messages: [{ from: 'customer', text }] }
      setThreads([created, ...threads])
      setActive(created)
    }
    setDraft('')
  }

  return (
    <Panel className={`chat-preview ${admin ? 'admin-chat-preview' : ''}`}>
      <Header page={page} />
      <main className="chat-page">
        <div className="chat-shell">
          <ThreadList threads={threads} active={active} onSelect={setActive} admin={admin} />
          <section className="conversation">
            <div className="conversation-heading">
              {admin && <div className="admin-customer"><div className="avatar">SC</div><b>Sarah Cruz</b></div>}
              <div><b>#{active.id}　<Status>{active.status}</Status></b><strong>{active.subtitle}</strong><small>{admin ? 'Client: Sarah Cruz · Cebu City' : 'Dispatch Support · Cebu Region'}</small></div>
            </div>
            <div className="messages">
              <span className="date-pill">Today, Nov 27, 2026</span>
              {active.messages.map((message, index) => <div key={`${active.id}-${index}`} className={`message ${message.from === 'customer' ? 'message-customer' : 'message-support'}`}>
                {message.from === 'support' && <span className="message-avatar">4H</span>}
                <p>{message.text}</p>
              </div>)}
            </div>
            <form className="composer" onSubmit={sendMessage}>
              <input aria-label="Message" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask 4HIM Logistics" />
              <button type="submit" aria-label="Send message">➤</button>
            </form>
          </section>
        </div>
      </main>
    </Panel>
  )
}
