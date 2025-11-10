import React, { useState, ChangeEvent, FormEvent } from 'react';
import StarRating from '../components/StarRating';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Type definition for practice record
interface PracticeRecord {
  id: string;
  date: string;
  videoDataUrl?: string;
  videoName?: string;
  rating: number;
  memo: string;
  checks: {
    raising: boolean;
    air: boolean;
    stirring: boolean;
    wrist: boolean;
  };
}

const defaultChecks = {
  raising: false,
  air: false,
  stirring: false,
  wrist: false,
};

const RecordPage: React.FC = () => {
  const [records, setRecords] = useLocalStorage<PracticeRecord[]>(
    'records',
    []
  );
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    // Default to today in YYYY-MM-DD format
    return new Date().toISOString().split('T')[0];
  });
  const [rating, setRating] = useState<number>(0);
  const [memo, setMemo] = useState<string>('');
  const [checks, setChecks] = useState<typeof defaultChecks>(defaultChecks);
  const [videoDataUrl, setVideoDataUrl] = useState<string | undefined>(undefined);
  const [videoName, setVideoName] = useState<string | undefined>(undefined);

  // Handle video file change: read as data URL for preview/persistence
  const handleVideoChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setVideoDataUrl(undefined);
      setVideoName(undefined);
      return;
    }
    setVideoName(file.name);
    const reader = new FileReader();
    reader.onloadend = () => {
      setVideoDataUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Handle checkbox toggles
  const handleCheckChange = (name: keyof typeof defaultChecks) => {
    setChecks((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  // Handle form submission
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedDate) return;
    const newRecord: PracticeRecord = {
      id: Date.now().toString(),
      date: selectedDate,
      videoDataUrl,
      videoName,
      rating,
      memo,
      checks: { ...checks },
    };
    setRecords([...records, newRecord]);
    // reset form fields
    setRating(0);
    setMemo('');
    setChecks(defaultChecks);
    setVideoDataUrl(undefined);
    setVideoName(undefined);
  };

  // Filter records for selected date
  const dailyRecords = records.filter((rec) => rec.date === selectedDate);

  // Delete a record by id
  const removeRecord = (id: string) => {
    setRecords(records.filter((rec) => rec.id !== id));
  };

  return (
    <div>
      <h2>練習記録</h2>
      {/* Date selector */}
      <div style={{ marginBottom: '1rem' }}>
        <label>
          記録日:
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            style={{ marginLeft: '0.5rem' }}
          />
        </label>
      </div>
      {/* Record list for the selected date */}
      <div style={{ marginBottom: '2rem' }}>
        <h3>この日の記録</h3>
        {dailyRecords.length === 0 && <p>まだ記録がありません。</p>}
        {dailyRecords.map((record) => (
          <div
            key={record.id}
            style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              marginBottom: '1rem',
              padding: '1rem',
              backgroundColor: '#fff',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <strong>評価:</strong>
              <span>{'★'.repeat(record.rating) + '☆'.repeat(5 - record.rating)}</span>
            </div>
            {record.videoDataUrl && (
              <video
                src={record.videoDataUrl}
                controls
                style={{ width: '100%', marginTop: '0.5rem' }}
              />
            )}
            {!record.videoDataUrl && record.videoName && (
              <p>動画: {record.videoName}</p>
            )}
            <p style={{ whiteSpace: 'pre-wrap' }}>{record.memo}</p>
            <ul style={{ paddingLeft: '1rem' }}>
              <li>かさ上げ: {record.checks.raising ? '✔' : '✘'}</li>
              <li>空気の量: {record.checks.air ? '✔' : '✘'}</li>
              <li>攪拌時間: {record.checks.stirring ? '✔' : '✘'}</li>
              <li>手首の返し: {record.checks.wrist ? '✔' : '✘'}</li>
            </ul>
            <button
              onClick={() => removeRecord(record.id)}
              style={{ backgroundColor: '#f44336', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}
            >
              削除
            </button>
          </div>
        ))}
      </div>
      {/* Form to add new record */}
      <div>
        <h3>新しい記録を追加</h3>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
          <div>
            <label>動画アップロード:</label>
            <input type="file" accept="video/*" onChange={handleVideoChange} />
            {videoName && <p>選択されたファイル: {videoName}</p>}
          </div>
          <div>
            <label>評価:</label>
            <StarRating rating={rating} onChange={setRating} />
          </div>
          <div>
            <label>メモ:</label>
            <textarea
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              rows={3}
              style={{ width: '100%', padding: '0.5rem' }}
            ></textarea>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                checked={checks.raising}
                onChange={() => handleCheckChange('raising')}
              />
              かさ上げ
            </label>
            <label style={{ marginLeft: '1rem' }}>
              <input
                type="checkbox"
                checked={checks.air}
                onChange={() => handleCheckChange('air')}
              />
              空気の量
            </label>
            <label style={{ marginLeft: '1rem' }}>
              <input
                type="checkbox"
                checked={checks.stirring}
                onChange={() => handleCheckChange('stirring')}
              />
              攪拌時間
            </label>
            <label style={{ marginLeft: '1rem' }}>
              <input
                type="checkbox"
                checked={checks.wrist}
                onChange={() => handleCheckChange('wrist')}
              />
              手首の返し
            </label>
          </div>
          <div>
            <button
              type="submit"
              style={{ backgroundColor: '#007aff', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}
            >
              追加
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RecordPage;