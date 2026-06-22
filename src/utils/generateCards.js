import cardData from "./cardData"

const levelConfig = {
  easy: {pairs: 4},
  medium: {pairs: 6},
  hard: {pairs: 8},
}

export function generateCards(level, cardType) {
  const { pairs } = levelConfig[level]
  const values = cardData[cardType].slice(0, pairs)
  const paired = [...values, ...values].map((value, index) => ({
    id: index,
    value,
    isFlipped: false,
    isMatched: false,
  }))
  return paired.sort(() => Math.random() - 0.5)
}
