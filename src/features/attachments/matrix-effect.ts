import { sleep } from "$lib/utils";
import type { Attachment } from "svelte/attachments";

const DELAY_MS = 60
const alphabet = "abcdefghijklmnopqrstuvwxyz" as const
const numbers = "0123456789" as const
const misc = "#$%&" as const
const characters = [
  ...alphabet,
  ...numbers,
  ...misc
]
const characterSet = new Set(characters)

const shuffle = <T>(array: T[]) => {
  const clonedArray = [...array];
  for (let i = clonedArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [clonedArray[i], clonedArray[j]] = [clonedArray[j], clonedArray[i]];
  }
  return clonedArray;
};

function getRandomChar() {
  const idx = Math.floor(Math.random() * characters.length)
  return characters[idx]
}

function matrixify(str: string) {
  return [...str].map((c) => {
    if (characterSet.has(c.toLowerCase())) {
      return getRandomChar()
    }
    return c
  }).join('')
}

async function dematrixify(e: HTMLSpanElement, from: string, to: string) {
  if (to.length !== from.length) throw new Error("Both string have to of the same length!")

  const randomIndexOrder = shuffle(
    Array.from({length: to.length}, (_, i) => i)
  )
  const changedIndices = new Set()

  for (let i = 0; i < to.length; i++) {
    const randIdx = randomIndexOrder[i];

    e.textContent = [...from].map((c, j) => {
      if (j !== randIdx) {
        if (
          changedIndices.has(j) ||
          !characterSet.has(c)
        ) {
          return to[j]
        }
        return getRandomChar()
      }
      changedIndices.add(j)
      return to[j]
    }).join('')
    await sleep(DELAY_MS)
  }
}

export const matrixEffect: Attachment<HTMLSpanElement> =(e) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let interval: ReturnType<typeof setInterval>
  const originalContent = e.textContent

  function run() {
    clearInterval(interval)
    interval = setInterval(() => {
      e.textContent = matrixify(originalContent)
    }, DELAY_MS)
  }

  function reset() {
    clearInterval(interval)
    // dematrixify(e, e.textContent, originalContent)
    e.textContent = originalContent
  }

  e.addEventListener('mouseenter', run)
  e.addEventListener('mouseleave', reset)

  return () => {
    clearInterval(interval)
    e.removeEventListener('mouseenter', run)
    e.removeEventListener('mouseleave', reset)
  }
}
