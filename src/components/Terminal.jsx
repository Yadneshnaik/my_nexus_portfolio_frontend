import { useState } from 'react'
import { Terminal as TerminalIcon, X, ChevronRight } from 'lucide-react'

const help = ['about — open identity profile', 'skills — open technical arsenal', 'projects — open mission control', 'experience — open mission logs', 'contact — open communication', 'help — show available commands', 'clear — clear terminal output']

export default function Terminal({ onNavigate }) {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')
  const [history, setHistory] = useState(['NEXUS TERMINAL v1.0', 'Type "help" to list available commands.'])
  const run = e => {
    e.preventDefault()
    const command = value.trim().toLowerCase()
    if (!command) return
    if (command === 'clear') setHistory([])
    else if (command === 'help') setHistory(h => [...h, `visitor@yn:~$ ${command}`, ...help])
    else if (['about', 'skills', 'projects', 'experience', 'contact'].includes(command)) {
      setHistory(h => [...h, `visitor@yn:~$ ${command}`, `Opening ${command} module...`])
      onNavigate(command)
    } else setHistory(h => [...h, `visitor@yn:~$ ${command}`, `Command not found: ${command}. Type "help".`])
    setValue('')
  }
  return <>
    <button className="terminal-launch" onClick={() => setOpen(!open)}><TerminalIcon size={15}/> TERMINAL</button>
    {open && <div className="terminal-window">
      <div className="terminal-head"><span><TerminalIcon size={14}/> NEXUS TERMINAL</span><button onClick={() => setOpen(false)} aria-label="Close terminal"><X size={16}/></button></div>
      <div className="terminal-output">{history.map((line, i) => <div key={i}>{line}</div>)}</div>
      <form onSubmit={run} className="terminal-input"><ChevronRight size={15}/><input autoFocus value={value} onChange={e => setValue(e.target.value)} placeholder="enter command..." /></form>
    </div>}
  </>
}
