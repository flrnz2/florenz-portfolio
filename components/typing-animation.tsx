"use client"
import { useState, useEffect } from "react"
import styles from "./typing-animation.module.css"

interface TypingAnimationProps {
  text: string
  typingSpeed?: number
  deletingSpeed?: number
  delayAfterTyping?: number
  delayAfterDeleting?: number
}

export default function TypingAnimation({
  text,
  typingSpeed = 100,
  deletingSpeed = 50,
  delayAfterTyping = 2000,
  delayAfterDeleting = 500,
}: TypingAnimationProps) {
  const [displayText, setDisplayText] = useState("")
  const [isTyping, setIsTyping] = useState(true)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    let timeout: NodeJS.Timeout

    // Typing phase
    if (isTyping && !isPaused) {
      if (displayText.length < text.length) {
        timeout = setTimeout(() => {
          setDisplayText(text.substring(0, displayText.length + 1))
        }, typingSpeed)
      } else {
        // Finished typing, pause before deleting
        setIsPaused(true)
        timeout = setTimeout(() => {
          setIsTyping(false)
          setIsDeleting(true)
          setIsPaused(false)
        }, delayAfterTyping)
      }
    }

    // Deleting phase
    if (isDeleting && !isPaused) {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(text.substring(0, displayText.length - 1))
        }, deletingSpeed)
      } else {
        // Finished deleting, pause before typing again
        setIsPaused(true)
        timeout = setTimeout(() => {
          setIsTyping(true)
          setIsDeleting(false)
          setIsPaused(false)
        }, delayAfterDeleting)
      }
    }

    return () => clearTimeout(timeout)
  }, [
    displayText,
    isTyping,
    isDeleting,
    isPaused,
    text,
    typingSpeed,
    deletingSpeed,
    delayAfterTyping,
    delayAfterDeleting,
  ])

  return (
    <span className={styles.typingText}>
      {displayText}
      <span className={styles.cursor}>|</span>
    </span>
  )
}
