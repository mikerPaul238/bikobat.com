import { useEffect, useRef } from "react";

interface Props {
  sound: string;
  isLoop?: boolean;
  isEnabled: boolean;
  isAutoplay?: boolean;
}

function PlayAudio({
  sound,
  isLoop = false,
  isAutoplay = false,
  isEnabled,
}: Props) {
  const audioRef = useRef<HTMLAudioElement>();

  useEffect(() => {
    if (isEnabled) {
      audioRef.current = new Audio(sound);
      audioRef.current.loop = isLoop;
      audioRef.current.autoplay = isAutoplay;
      audioRef.current.play();
    } else {
      audioRef.current?.pause();
    }
  }, [isAutoplay, isEnabled, isLoop, sound]);
}

export default PlayAudio;
