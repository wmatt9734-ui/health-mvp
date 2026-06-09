/**
 * quotes.js — 预置金句数据
 */

const QUOTES = [
  { id: 'q01', text: '你不需要完美，你只需要真实。', author: '' },
  { id: 'q02', text: '每一次呼吸都是新的开始。', author: '' },
  { id: 'q03', text: '允许自己慢下来，也是一种勇敢。', author: '' },
  { id: 'q04', text: '你的感受是真实的，也是重要的。', author: '' },
  { id: 'q05', text: '照顾好自己，不是自私，是必要。', author: '' },
  { id: 'q06', text: '今天很难，但你已经撑过来了。', author: '' },
  { id: 'q07', text: '不必每一步都走得漂亮，走就好。', author: '' },
  { id: 'q08', text: '温柔对待自己，就像对待一个需要安慰的朋友。', author: '' },
  { id: 'q09', text: '休息不是放弃，是为了走更远的路。', author: '' },
  { id: 'q10', text: '你值得被善待，首先来自你自己。', author: '' },
  { id: 'q11', text: '情绪是访客，来了又走，你才是主人。', author: '' },
  { id: 'q12', text: '每一个微小的自我照顾，都是对自己的善意。', author: '' },
  { id: 'q13', text: '承认脆弱不是软弱，而是力量。', author: '' },
  { id: 'q14', text: '你不必等到完美才开始爱自己。', author: '' },
  { id: 'q15', text: '今天做到的每一件小事，都值得被看见。', author: '' },
  { id: 'q16', text: '身体在用它的方式和你说话，试着倾听。', author: '' },
  { id: 'q17', text: '你已经在努力了，这就够了。', author: '' },
  { id: 'q18', text: '给自己一个拥抱，你值得这份温暖。', author: '' },
  { id: 'q19', text: '雨天也是好天气，它让万物生长。', author: '' },
  { id: 'q20', text: '你比你以为的更坚强，比你看到的更温柔。', author: '' },
  { id: 'q21', text: '慢慢来，比较快。', author: '' },
  { id: 'q22', text: '今天你选择了记录，这就是在照顾自己。', author: '' },
  { id: 'q23', text: '不完美的一天，也是完整的一天。', author: '' },
  { id: 'q24', text: '你的存在本身，就是一件值得庆祝的事。', author: '' }
]

function getRandomQuote() {
  const idx = Math.floor(Math.random() * QUOTES.length)
  return QUOTES[idx]
}

function getAllQuotes() {
  return QUOTES
}

module.exports = { getRandomQuote, getAllQuotes }
