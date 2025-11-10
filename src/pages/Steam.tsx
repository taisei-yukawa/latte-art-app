import React from 'react';

// ステップ定義（必要に応じてgifを追加してください）
const steamSteps: Array<{
  title: string;
  description?: string;
  gif?: string; // /public 直下の配信パス（例: /gifs/xxx.gif）
}> = [
  {
    title: '空吹かし',
    description: 'スチームワンド内に残った水分を取り除きます。',
    gif: '/gifs/water_remove.gif',
  },
  {
    title: '3点固定',
    description: 'ピッチャーの側面と先端、手を固定します。',
    // gif: '/gifs/steam_tripod.gif',
  },
  {
    title: 'ノズルを差し込む',
    description: 'ピッチャーに対して斜めにノズルを差し込みます。',
    // gif: '/gifs/steam_insert_nozzle.gif',
  },
  {
    title: '空気入れ',
    description: '表面に近い位置で空気を取り入れます。',
    // gif: '/gifs/steam_air.gif',
  },
  {
    title: '攪拌',
    description: 'ピッチャーを傾け、ミルクを回して泡をきめ細かくします。ミルクが回転するように！',
    // gif: '/gifs/steam_whirl.gif',
  },
];

const cardStyle: React.CSSProperties = {
  marginBottom: '1.5rem',
  border: '1px solid #ddd',
  borderRadius: '12px',
  overflow: 'hidden',
  backgroundColor: '#fff',
};

const Steam: React.FC = () => {
  return (
    <div>
      <h2>スチーミングの手順</h2>
      <ol style={{ padding: 0, listStyle: 'none' }}>
        {steamSteps.map((step, index) => (
          <li key={index} style={cardStyle}>
            <div style={{ padding: '1rem' }}>
              <h3 style={{ marginTop: 0 }}>
                {index + 1}. {step.title || '（タイトル未設定）'}
              </h3>
              {step.description && <p style={{ marginTop: 0 }}>{step.description}</p>}

              {/* GIF or プレースホルダ */}
              {step.gif ? (
                <img
                  src={step.gif}
                  loading="lazy"
                  style={{
                    width: '100%',
                    maxWidth: 720,
                    display: 'block',
                    borderRadius: 12,
                    aspectRatio: '16 / 9',
                    objectFit: 'cover',
                  }}
                />
              ) : (
                <div
                  style={{
                    marginTop: '0.5rem',
                    width: '100%',
                    maxWidth: 720,
                    aspectRatio: '16 / 9',
                    backgroundColor: '#eaeaea',
                    borderRadius: 12,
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
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Steam;
