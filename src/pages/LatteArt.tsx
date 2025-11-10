import React from 'react';

// Data for latte art steps
const latteSteps = [
  { title: 'かさ上げ', description: 'カップにミルクを注ぎ、液面を持ち上げる準備をします。' },
  { title: 'アート', description: 'ゆっくりと注ぎながら、ラテアートを描きます。' },
];

const LatteArt: React.FC = () => {
  return (
    <div>
      <h2>ラテアートの手順</h2>
      <ol style={{ padding: 0, listStyle: 'none' }}>
        {latteSteps.map((step, index) => (
          <li
            key={index}
            style={{
              marginBottom: '1.5rem',
              border: '1px solid #ddd',
              borderRadius: '8px',
              overflow: 'hidden',
              backgroundColor: '#fff',
            }}
          >
            <div style={{ padding: '1rem' }}>
              <h3 style={{ marginTop: 0 }}>
                {index + 1}. {step.title}
              </h3>
              <p>{step.description}</p>
              {/* Placeholder for user-provided GIF */}
              <div
                style={{
                  marginTop: '0.5rem',
                  width: '100%',
                  paddingTop: '56.25%',
                  backgroundColor: '#eaeaea',
                  position: 'relative',
                  textAlign: 'center',
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    color: '#888',
                  }}
                >
                  GIFをここに挿入
                </span>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default LatteArt;