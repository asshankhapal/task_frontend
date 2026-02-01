import React, {useState} from 'react'

export default function Contact(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  function handleSubmit(e){
    e.preventDefault()
    // currently frontend-only: just show a thank-you
    setSent(true)
    setName(''); setEmail(''); setMessage('')
  }

  return (
    <div className="container mx-auto my-8 p-4">
      <div className="mx-auto max-w-3xl bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold mb-3">Contact</h2>
        {!sent ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input required value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" className="p-3 border rounded-md" />
            <input required value={email} onChange={e=>setEmail(e.target.value)} placeholder="Your email" type="email" className="p-3 border rounded-md" />
            <textarea required value={message} onChange={e=>setMessage(e.target.value)} placeholder="Message" rows={5} className="p-3 border rounded-md" />
            <div className="flex justify-end">
              <button type="submit" className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-md">Send</button>
            </div>
          </form>
        ) : (
          <div className="text-green-600">Thanks — your message was sent (demo).</div>
        )}
      </div>
    </div>
  )
}
