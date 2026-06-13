import { useEffect, useState } from 'react'

interface TypingOpts {
  type?: number
  hold?: number
  del?: number
  enabled?: boolean
}

/** Rotating typewriter effect over a list of words. */
export function useTyping(words: string[], opts?: TypingOpts) {
  const type = opts?.type ?? 70
  const hold = opts?.hold ?? 1800
  const del = opts?.del ?? 35
  const enabled = opts?.enabled ?? true

  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!enabled) return
    const word = words[index % words.length] ?? ''
    let timer: number

    if (!deleting) {
      if (text.length < word.length) {
        timer = window.setTimeout(() => setText(word.slice(0, text.length + 1)), type)
      } else {
        timer = window.setTimeout(() => setDeleting(true), hold)
      }
    } else {
      if (text.length > 0) {
        timer = window.setTimeout(() => setText(word.slice(0, text.length - 1)), del)
      } else {
        setDeleting(false)
        setIndex((i) => (i + 1) % words.length)
      }
    }
    return () => window.clearTimeout(timer)
  }, [text, deleting, index, words, type, hold, del, enabled])

  return enabled ? text : (words[0] ?? '')
}
