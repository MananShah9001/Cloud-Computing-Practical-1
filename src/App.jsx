import { useState, useEffect } from 'react';

const CLOUD_URL = 'http://localhost:4000/api/data';

function Input({ value }) {
  return <p>{value}</p>;
}

export default function App() {
  const [data, setData] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetch(CLOUD_URL)
      .then((res) => res.json())
      .then((result) => setData(result.value))
      .catch(() => setStatus('Could not reach cloud server'));
  }, []);

  const saveToCloud = async () => {
    setStatus('Saving...');
    try {
      await fetch(CLOUD_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ value: data }),
      });
      setStatus('Saved to cloud');
    } catch {
      setStatus('Failed to save');
    }
  };

  return (
    <div>
      <input
        type="text"
        value={data}
        onChange={(e) => setData(e.target.value)}
      />
      <button onClick={saveToCloud}>Save</button>
      <small> {status}</small>

      <Input value={data} />
    </div>
  );
}
