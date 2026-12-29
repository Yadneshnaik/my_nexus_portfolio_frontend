
import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function MusicPlayer() {
  const [sound, setSound] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio('/sounds/nexus-theme.mp3');

    audio.loop = true;
    audio.volume = 0.25;

    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setSound(false);
    } else {
      try {
        await audio.play();
        setSound(true);
      } catch (error) {
        console.error('Unable to play background music:', error);
        setSound(false);
      }
    }
  };

  return (
    <button
      className={`music-toggle ${sound ? 'music-active' : ''}`}
      onClick={toggleMusic}
      title={sound ? 'Turn background music off' : 'Turn background music on'}
      aria-label={sound ? 'Turn background music off' : 'Turn background music on'}
    >
      {sound ? <Volume2 size={16} /> : <VolumeX size={16} />}
    </button>
  );
}
