const board = document.getElementById('chessboard');
const boardMessage = document.getElementById('boardMessage');
const resetBtn = document.getElementById('resetBtn');
const quizOptions = document.getElementById('quizOptions');
const quizQuestion = document.getElementById('quizQuestion');
const quizResult = document.getElementById('quizResult');
const nextQuestion = document.getElementById('nextQuestion');

const initialBoard = [
  ['♜','♞','♝','♛','♚','♝','♞','♜'],
  ['♟','♟','♟','♟','♟','♟','♟','♟'],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['♙','♙','♙','♙','♙','♙','♙','♙'],
  ['♖','♘','♗','♕','♔','♗','♘','♖']
];

const pieceType = {
  '♔': 'king', '♕': 'queen', '♖': 'rook', '♗': 'bishop', '♘': 'knight', '♙': 'pawn',
  '♚': 'king', '♛': 'queen', '♜': 'rook', '♝': 'bishop', '♞': 'knight', '♟': 'pawn'
};

const pieceColor = {
  '♔': 'white', '♕': 'white', '♖': 'white', '♗': 'white', '♘': 'white', '♙': 'white',
  '♚': 'black', '♛': 'black', '♜': 'black', '♝': 'black', '♞': 'black', '♟': 'black'
};

let selectedSquare = null;
let currentMode = 'white';

function renderBoard(boardState) {
  board.innerHTML = '';

  for (let rank = 0; rank < 8; rank++) {
    for (let file = 0; file < 8; file++) {
      const square = document.createElement('div');
      square.classList.add('square');
      const isLight = (rank + file) % 2 === 0;
      square.classList.add(isLight ? 'light' : 'dark');
      square.dataset.rank = rank;
      square.dataset.file = file;
      const piece = boardState[rank][file];
      if (piece) {
        const span = document.createElement('span');
        span.textContent = piece;
        square.appendChild(span);
      }
      square.addEventListener('click', () => handleSquareClick(rank, file, square, piece));
      board.appendChild(square);
    }
  }
}

function handleSquareClick(rank, file, square, piece) {
  clearHighlights();

  if (piece) {
    const color = pieceColor[piece];
    selectedSquare = { rank, file, piece, color };
    const moves = calculateMoves(rank, file, piece);
    if (moves.length > 0) {
      boardMessage.textContent = `اختر مربعًا لتعرف الحركات المتاحة للقطعة ${piece}.`;
      moves.forEach(move => markSquare(move.rank, move.file));
      square.classList.add('active');
    } else {
      boardMessage.textContent = 'لا توجد حركات متاحة لهذه القطعة هنا.';
    }
  } else {
    boardMessage.textContent = 'اختر قطعة أولاً من اللوحة لتعرض حركاتها.';
    selectedSquare = null;
  }
}

function clearHighlights() {
  document.querySelectorAll('.square').forEach(sq => {
    sq.classList.remove('marked', 'active');
  });
}

function markSquare(rank, file) {
  const selector = `.square[data-rank="${rank}"][data-file="${file}"]`;
  const square = document.querySelector(selector);
  if (square) square.classList.add('marked');
}

function calculateMoves(rank, file, piece) {
  const type = pieceType[piece];
  const color = pieceColor[piece];
  const moves = [];

  function addMove(r, f) {
    if (r >= 0 && r < 8 && f >= 0 && f < 8) {
      if (!initialBoard[r][f] || pieceColor[initialBoard[r][f]] !== color) {
        moves.push({ rank: r, file: f });
      }
    }
  }

  function scanDirection(dr, df) {
    let r = rank + dr;
    let f = file + df;
    while (r >= 0 && r < 8 && f >= 0 && f < 8) {
      if (!initialBoard[r][f]) {
        addMove(r, f);
      } else {
        if (pieceColor[initialBoard[r][f]] !== color) addMove(r, f);
        break;
      }
      r += dr;
      f += df;
    }
  }

  switch (type) {
    case 'pawn':
      const dir = color === 'white' ? -1 : 1;
      addMove(rank + dir, file);
      addMove(rank + dir, file - 1);
      addMove(rank + dir, file + 1);
      break;
    case 'rook':
      [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dr,df]) => scanDirection(dr, df));
      break;
    case 'bishop':
      [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([dr,df]) => scanDirection(dr, df));
      break;
    case 'queen':
      [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([dr,df]) => scanDirection(dr, df));
      break;
    case 'king':
      [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([dr,df]) => addMove(rank + dr, file + df));
      break;
    case 'knight':
      [[2,1],[2,-1],[-2,1],[-2,-1],[1,2],[1,-2],[-1,2],[-1,-2]].forEach(([dr,df]) => addMove(rank + dr, file + df));
      break;
  }

  return moves;
}

resetBtn.addEventListener('click', () => {
  selectedSquare = null;
  boardMessage.textContent = 'اضغط على قطعة في اللوحة لعرض الحركات المتاحة.';
  renderBoard(initialBoard);
});

const quizQuestions = [
  {
    question: 'ما هي القطعة الأقوى في الشطرنج؟',
    options: ['الملك', 'الملكة', 'الحصان', 'الفيل'],
    answer: 'الملكة'
  },
  {
    question: 'أي قطعة تتحرك على شكل L؟',
    options: ['القطة', 'القلعة', 'الحصان', 'البيدق'],
    answer: 'الحصان'
  },
  {
    question: 'ما هو الهدف النهائي في الشطرنج؟',
    options: ['أخذ أكبر عدد من القطع', 'تحقيق كش مات للملك', 'تبييت الملك', 'فتح الطريق للملكة'],
    answer: 'تحقيق كش مات للملك'
  }
];

let currentQuestionIndex = 0;
let score = 0;

function loadQuizQuestion() {
  const current = quizQuestions[currentQuestionIndex];
  quizQuestion.textContent = current.question;
  quizOptions.innerHTML = '';
  quizResult.textContent = '';

  current.options.forEach(option => {
    const button = document.createElement('button');
    button.textContent = option;
    button.addEventListener('click', () => checkAnswer(option));
    quizOptions.appendChild(button);
  });
}

function checkAnswer(selected) {
  const current = quizQuestions[currentQuestionIndex];
  if (selected === current.answer) {
    quizResult.textContent = 'إجابة صحيحة! أحسنت.';
    quizResult.style.color = '#1d7a2d';
    score += 1;
  } else {
    quizResult.textContent = `الإجابة غير صحيحة. الإجابة الصحيحة هي: ${current.answer}`;
    quizResult.style.color = '#a72f2f';
  }
}

nextQuestion.addEventListener('click', () => {
  currentQuestionIndex += 1;
  if (currentQuestionIndex >= quizQuestions.length) {
    quizQuestion.textContent = `انتهى الاختبار! لقد أتممت ${score} من ${quizQuestions.length} أسئلة.`;
    quizOptions.innerHTML = '';
    quizResult.textContent = '';
    nextQuestion.disabled = true;
  } else {
    loadQuizQuestion();
  }
});

renderBoard(initialBoard);
boardMessage.textContent = 'اضغط على قطعة في اللوحة لعرض الحركات المتاحة.';
loadQuizQuestion();
