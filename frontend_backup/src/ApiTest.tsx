import React, { useEffect, useState } from "react";
import axios from "axios";

const ApiTest: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/diaries/1")
      .then((res) => setData(res.data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>🧩 백엔드 연결 테스트</h2>
      {error ? (
        <p style={{ color: "red" }}>❌ 에러: {error}</p>
      ) : data ? (
        <pre
          style={{
            background: "#f3f3f3",
            padding: "10px",
            borderRadius: "6px",
          }}
        >
          {JSON.stringify(data, null, 2)}
        </pre>
      ) : (
        <p>⏳ 불러오는 중...</p>
      )}
    </div>
  );
};

export default ApiTest;
