
import { useState } from 'react';
import {
  Terminal as TerminalIcon,
  X,
  ChevronRight
} from 'lucide-react';

const help = [
  'home       — open command center',
  'about      — open identity profile',
  'skills     — open technical arsenal',
  'projects   — open mission control',
  'experience — open professional timeline',
  'contact    — open communication',
  'work       — open creative work profile',
  'help       — show available commands',
  'clear      — clear terminal output'
];

const commands = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'work',
  'contact'
];

export default function Terminal({ onNavigate }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');

  const [history, setHistory] = useState([
    'NEXUS TERMINAL v1.1',
    'SYSTEM STATUS: ONLINE',
    'Welcome to Yadnesh Naik Personal OS.',
    'Type "help" to list available commands.'
  ]);

  const run = event => {
    event.preventDefault();

    const command = value.trim().toLowerCase();

    if (!command) return;

    if (command === 'clear') {
      setHistory([]);
    }

    else if (command === 'help') {
      setHistory(previous => [
        ...previous,
        `visitor@yn:~$ ${command}`,
        ...help
      ]);
    }

    else if (commands.includes(command)) {
      setHistory(previous => [
        ...previous,
        `visitor@yn:~$ ${command}`,
        `Opening ${command} module...`,
        'Navigation successful.'
      ]);

      onNavigate(command);
    }

    else {
      setHistory(previous => [
        ...previous,
        `visitor@yn:~$ ${command}`,
        `Command not found: ${command}. Type "help" for commands.`
      ]);
    }

    setValue('');
  };

  return (
    <>
      <button
        className="terminal-launch"
        onClick={() => setOpen(previous => !previous)}
        aria-label="Toggle terminal"
      >
        <TerminalIcon size={15} />
        TERMINAL
      </button>

      {open && (
        <div className="terminal-window">
          <div className="terminal-head">
            <span>
              <TerminalIcon size={14} />
              NEXUS TERMINAL
            </span>

            <button
              onClick={() => setOpen(false)}
              aria-label="Close terminal"
            >
              <X size={16} />
            </button>
          </div>

          <div className="terminal-output" aria-live="polite">
            {history.map((line, index) => (
              <div key={index}>{line}</div>
            ))}
          </div>

          <form onSubmit={run} className="terminal-input">
            <ChevronRight size={15} />

            <input
              autoFocus
              value={value}
              onChange={event => setValue(event.target.value)}
              placeholder="enter command..."
              aria-label="Enter terminal command"
            />
          </form>
        </div>
      )}
    </>
  );
}
