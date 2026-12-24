import { makeAIService } from "@/api/factories/makeAIService";
import { toast } from "@/components/ui/Toast";
import type { AIRequestInput, AIRequestOutput } from "@/types/ai";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { useAudioRecorder } from "../../../../hooks/useAudioRecorder";

export interface IChatMessage {
  id: string,
  input: string,
  read: boolean,
  from: 'agent' | 'user',
  isNew: boolean,
  error?: boolean
}


interface IProps {
  onSubmit: (data: AIRequestOutput) => Promise<void>
}


const aiChatSchema = z.object({
  message: z.string().min(1, 'Message is required'),
}) satisfies z.ZodType<AIRequestInput>;

export function useAIChat({ onSubmit }: IProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'idle' | 'typing' | 'recording' | 'confirmation'>('idle');
  const { start, stop, timeline, audio: record, discard, audioFile } = useAudioRecorder();
  const [messages, setMessages] = useState<IChatMessage[]>([
    { id: crypto.randomUUID(), input: 'Hey there! I\'m Formy, and I\'ll help you create your custom form quickly! Ask me anything :)', from: 'agent', isNew: true, read: isOpen }
  ]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      scrollToBottom(true);
    });
    return () => cancelAnimationFrame(frameId);
  }, [isOpen])
  const scrollToBottom = (firstMount = false) => {
    if (!isOpen) return;
    scrollRef.current?.scrollIntoView({ behavior: firstMount ? 'instant' : 'smooth' });
  }
  const form = useForm({
    resolver: zodResolver(aiChatSchema)
  });

  useEffect(() => {
    const subscription = form.watch((data) => {
      if (data.message) {
        setMode('typing');
      } else {
        setMode('idle');
      }
    });
    return () => subscription.unsubscribe();
  }, [form.watch])
  const addAIResponse = (response: AIRequestOutput) => {
    if (response) {
      setMessages((prev) => [...prev, {
        from: 'agent', id: crypto.randomUUID(), input: response.message, isNew: true,
        read: isOpen
      }])
    }
    form.setFocus('message');
    onSubmit(response);
  }
  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      setMessages((prev) => [...prev, {
        id: crypto.randomUUID(),
        input: data.message, from: 'user', isNew: true, read: isOpen
      }]);

      form.resetField('message');
      const response = await makeAIService().send(data);
      addAIResponse(response);
    } catch (err) {
      toast.add({
        type: 'error',
        title: 'An error has occurred',
        description: err instanceof Error ? err.message : ''
      });
      setMessages((prev) => {
        const lastItem = prev.at(-1);
        if (lastItem && lastItem.from === 'user') {
          lastItem.error = true;
          prev[prev.length - 1] = lastItem;
        }
        return prev;
      })
    }
  });

  const handleRetry = async (message: IChatMessage) => {
    if (!message) return;

    setMessages((prev) => {
      const index = prev.findIndex(msg => message.id === msg.id);
      if (index === -1) return prev;

      return prev.filter(msg => msg.id !== message.id);
    });
    form.setValue('message', message.input);
    await handleSubmit();
  }
  const handleOpen = (open: boolean) => {
    setIsOpen(open);
    setMessages(messages.map(message => ({
      ...message,
      read: true,
      ...(!open ? { isNew: false } : {})

    })));
  }

  const handleAudioRecord = async () => {
    if (mode !== 'confirmation' && mode !== 'recording' && mode !== 'idle') return;
    if (mode === 'idle') {
      await start();
      setMode('recording');
      return
    }
    if (mode === 'recording') {
      setMode('confirmation');
      stop();
      return;
    }
    await handleSubmitAudio();
    // setMode('idle')

  }

  const handleDiscard = () => {
    discard();
    setMode('idle');
  }

  const handleSubmitAudio = async () => {
    if (!audioFile) return;
    try {
      const response = await makeAIService().listen(audioFile);
      addAIResponse(response);
      setMode('idle');
    } catch (err) {
      toast.add({
        type: 'error',
        title: 'Error on audio upload',
        description: err instanceof Error ? err.message : 'Unknown error'
      })
    }
  }

  const scrollRef = useRef<HTMLDivElement>(null);
  const count = messages.filter(msg => !msg.read).length;
  return {
    handleOpen,
    handleSubmit,
    form,
    count,
    open: isOpen,
    messages,
    scrollRef,
    retry: handleRetry,
    mode,
    audio: { handleAudioRecord, timeline, record, discard: handleDiscard }
  }
}