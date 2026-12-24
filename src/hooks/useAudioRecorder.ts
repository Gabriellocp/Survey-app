import { useRef, useState } from "react";

export function useAudioRecorder() {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [timeline, setTimeline] = useState<number[]>([]);
  const [audioUrl, setAudioUrl] = useState<string>('');
  const [audioFile, setAudioFile] = useState<Blob | null>(null);
  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : 'audio/mp4';

      const recorder = new MediaRecorder(stream, { mimeType });
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {

        const blob = new Blob(chunksRef.current, { type: mimeType });
        const url = URL.createObjectURL(blob);
        const waves = await extractWaveformPeaks(blob)
        setTimeline(waves);

        setAudioFile(blob);
        console.log(blob)
        setAudioUrl(url);

        // Desliga o ícone vermelho de gravação na aba do navegador
        stream.getTracks().forEach((track) => track.stop());
      };

      recorder.start(1000);
      return true;
    } catch (err) {
      return false;
    }
  }
  const stop = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
  }


  async function extractWaveformPeaks(audioBlob: Blob, barsCount = 40): Promise<number[]> {
    const arrayBuffer = await audioBlob.arrayBuffer();
    const audioContext = new AudioContext();

    try {
      // Decodifica o WebM/MP4 para amostras PCM brutas (-1.0 a 1.0)
      const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
      const rawData = audioBuffer.getChannelData(0); // Canal mono/esquerdo
      const blockSize = Math.floor(rawData.length / barsCount);

      const peaks: number[] = [];

      for (let i = 0; i < barsCount; i++) {
        const start = i * blockSize;
        let sumSquares = 0;

        // Calcula o RMS (energia sonora) de cada fatia de tempo
        for (let j = 0; j < blockSize; j++) {
          const sample = rawData[start + j] || 0;
          sumSquares += sample * sample;
        }

        peaks.push(Math.sqrt(sumSquares / blockSize));
      }

      // Normaliza de 0 a 100 usando o maior pico do áudio como teto
      const maxPeak = Math.max(...peaks, 0.001);
      return peaks.map((peak) => Math.round((peak / maxPeak) * 100));
    } finally {
      await audioContext.close();
    }
  }

  const discard = () => {
    setAudioUrl('');
    setTimeline([]);
    chunksRef.current = [];
  }
  return {
    start, stop, confirm, timeline, audio: audioUrl, discard, audioFile
  }
}