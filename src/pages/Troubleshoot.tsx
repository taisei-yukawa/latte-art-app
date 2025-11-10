import React from 'react';

// Troubleshooting Q&A data
const qaItems = [
  {
    question: '泡がボソボソになる',
    answer:
      'スチームワンドの位置が浅すぎると大きな泡が出来てしまいます。図の位置にノズルを合わせ、適度な深さで攪拌しましょう。',
  },
  {
    question: 'ミルクが熱くなりすぎる',
    answer:
      '適温は約60〜65℃です。手のひらでピッチャーの側面を触り、熱くなってきたらスチームを止めましょう。',
  },
  {
    question: 'ラテアートの形が崩れる',
    answer:
      '注ぎ始めは高い位置から細く注ぎ、かさ上げが出来てきたら低い位置からゆっくりと注ぎます。',
  },
  {
    question: 'アートが縦伸びする',
    answer:
      'カップを返せていません。ミルクを流すのに合わせてスムーズに返しましょう。',
  },
];

const Troubleshoot: React.FC = () => {
  return (
    <div>
      <h2>トラブルシューティング</h2>
      {qaItems.map((item, index) => (
        <div
          key={index}
          style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            marginBottom: '1rem',
            backgroundColor: '#fff',
          }}
        >
          <details style={{ padding: '1rem' }}>
            <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>
              {item.question}
            </summary>
            <p style={{ marginTop: '0.5rem' }}>{item.answer}</p>
          </details>
        </div>
      ))}
    </div>
  );
};

export default Troubleshoot;