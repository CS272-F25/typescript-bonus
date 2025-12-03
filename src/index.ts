console.log("Script loaded");

const NUM_CARDS = 12;
let isInteractable = true;

type Card = {
  // TODO 1: figure out the Card type
  // stuff goes here!
};

// TODO 2: add the Card type to the global cards array.
// It should have type Array<Card>
let cards = [];

// TODO 3: add types to function parameters and return values
// (if the function has no return value, its type is "void")
function flip(card) {
  if (card.state === "faceUp") {
    clearCard(card);
  } else if (card.state === "faceDown") {
    card.state = "faceUp";
    card.node.innerText = DECK[card.value] || "";
    if (card.value > 12 && card.value < 39) {
      card.node.style.color = "red";
    } else {
      card.node.style.color = "black";
    }
  }
}

// TODO 3: add types to function parameters and return values
// (if the function has no return value, its type is "void")
function checkMatches(card) {
  const [candidateMatchCard] = cards.filter(
    (c) => c !== card && c.state === "faceUp"
  );
  if (!candidateMatchCard) {
    return;
  }

  if (candidateMatchCard.value === card.value) {
    card.state = "matched";
    card.node.innerText += "✓";
    candidateMatchCard.state = "matched";
    candidateMatchCard.node.innerText += "✓";
  } else {
    isInteractable = false;
    setTimeout(() => {
      clearCard(card);
      clearCard(candidateMatchCard);
      isInteractable = true;
    }, 1000);
  }
}

// TODO 3: add types to function parameters and return values
// (if the function has no return value, its type is "void")
function clearCard(card) {
  card.state = "faceDown";
  card.node.innerText = "🂠";
  card.node.style.color = "blue";
}

// TODO 3: add types to function parameters and return values
// (if the function has no return value, its type is "void")
function layoutCards(cardValues) {
  const cardsNode = document.getElementById("cards");
  if (!cardsNode) {
    throw new Error("No node with id cards");
  }
  cardsNode.innerHTML = "";
  cards = [];
  cardValues.forEach((cardValue) => {
    const cardNode = document.createElement("p");
    cardNode.style.fontSize = "6rem";
    cardNode.style.cursor = "pointer";
    // TODO 4: add a type to the `card` variable here
    const card = {
      value: cardValue,
      state: "faceDown",
      node: cardNode,
    };
    clearCard(card);
    cards.push(card);
    cardNode.addEventListener("click", () => {
      if (isInteractable) {
        flip(card);
        checkMatches(card);
      }
    });

    cardNode.className = "col-6 col-sm-4 col-lg-3";
    cardsNode.appendChild(cardNode);
  });
}

// TODO 5: .getElementById might return `null`. Handle this situation.
const resetButtonNode = document.getElementById("reset-btn");
resetButtonNode.addEventListener("click", () => {
  const uniqueCards = generateRandomCards(NUM_CARDS / 2);
  const unshuffledCards = [...uniqueCards, ...uniqueCards];
  const shuffledCards = shuffle(unshuffledCards);
  layoutCards(shuffledCards);
});

// You should not need to alter anything below here!

function generateRandomCards(n_cards: number): Array<number> {
  const cards = new Set<number>();
  while (cards.size < n_cards) {
    cards.add(Math.floor(Math.random() * 52));
  }
  return Array.from(cards);
}

function shuffle<T>(incomingArr: Array<T>): Array<T> {
  const arr = Array.from(incomingArr);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const el1 = arr[i]!;
    const el2 = arr[j]!;
    arr[i] = el2;
    arr[j] = el1;
  }
  return arr;
}

const DECK = [
  "🂡",
  "🂢",
  "🂣",
  "🂤",
  "🂥",
  "🂦",
  "🂧",
  "🂨",
  "🂩",
  "🂪",
  "🂫",
  "🂭",
  "🂮",
  "🂱",
  "🂲",
  "🂳",
  "🂴",
  "🂵",
  "🂶",
  "🂷",
  "🂸",
  "🂹",
  "🂺",
  "🂻",
  "🂽",
  "🂾",
  "🃁",
  "🃂",
  "🃃",
  "🃄",
  "🃅",
  "🃆",
  "🃇",
  "🃈",
  "🃉",
  "🃊",
  "🃋",
  "🃍",
  "🃎",
  "🃑",
  "🃒",
  "🃓",
  "🃔",
  "🃕",
  "🃖",
  "🃗",
  "🃘",
  "🃙",
  "🃚",
  "🃛",
  "🃝",
  "🃞",
];
