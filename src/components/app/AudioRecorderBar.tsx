import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface IAudioRecorderBarProps {
  record: {
    timeline: number[],
    data: string
  }
  isRecording: boolean
}

export function AudioRecorderBar({
  record, isRecording
}: IAudioRecorderBarProps) {
  const [isPlaying, setIsPlaying] = useState(!isRecording);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (!isPlaying) return;

    let animationId: number;
    const updateProgress = () => {
      const time = audioRef.current?.currentTime ?? 0;
      const total = audioRef.current?.duration ?? 1;
      const current = (time / total) * 100;
      setProgress(current);
      animationId = requestAnimationFrame(updateProgress);
    }

    animationId = requestAnimationFrame(updateProgress);


    return () => cancelAnimationFrame(animationId);

  }, [isPlaying]);

  useEffect(() => {
    if (progress !== 100) return;
    setIsPlaying(false);
  }, [progress])

  const handlePlay = () => {
    setIsPlaying(true);
    audioRef.current?.play();
  }
  const handlePause = () => {
    setIsPlaying(false);
    audioRef.current?.pause();
  }
  const handleSelection = (progress: number) => {
    if (!audioRef.current) return;
    const timestamp = (progress / 100) * audioRef.current.duration;
    audioRef.current.currentTime = timestamp;
    setProgress(progress);
  }
  return (
    <>
      <audio className="w-full" src={record.data} ref={audioRef} />
      {isRecording && <div className="flex flex-1 animate-pulse justify-center font-medium">Recording</div>}
      {!isRecording && <div className="border rounded-2xl flex flex-1 p-1 h-8 items-center gap-1 ">
        {!isPlaying && <Play className="size-4 cursor-pointer" onClick={handlePlay} />}
        {isPlaying && <Pause className="size-4 cursor-pointer" onClick={handlePause} />}
        <div className="relative h-full flex flex-1"

          onPointerDown={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const progress = ((e.clientX - rect.left) / rect.width) * 100;
            handleSelection(progress);
          }}
        >
          <div className="flex flex-1 items-center gap-0.5 p-0.5"
          >
            {record.timeline.map((timestamp, idx) => {
              return <div key={idx} style={{
                height: `${Math.max(timestamp, 16)}%`,
                animationDuration: '5000'
              }}
                className="rounded-full flex-1 flex border bg-white min-w-px">
              </div>
            })}
          </div>
          <div style={{
            clipPath: `inset(0 ${100 - progress}% 0 0)`
          }}
            className="flex flex-1 items-center gap-0.5 absolute inset-0 p-0.5"
          >
            {record.timeline.map((timestamp, idx) => {
              return <div key={idx} style={{
                height: `${Math.max(timestamp, 16)}%`,
                animationDuration: '5000'
              }}
                className="rounded-full flex-1 flex border bg-blue-900 min-w-px ring-[0.2px]">
              </div>
            })}
          </div>
        </div>
      </div>
      }

    </>
  )
}