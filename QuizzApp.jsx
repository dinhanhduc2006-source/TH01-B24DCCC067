import React, { useState } from "react";

const questions = [
  {
    question: "ReactJS dùng để làm gì?",
    options: ["Mobile App", "Web UI", "Hệ điều hành", "Cơ sở dữ liệu"],
    correct: "Web UI",
  },
  {
    question: "Props trong React là gì?",
    options: ["Trạng thái", "Thuộc tính truyền vào", "API", "CSS"],
    correct: "Thuộc tính truyền vào",
  },
  {
    question: "State dùng để?",
    options: [
      "Quản lý dữ liệu thay đổi",
      "Định nghĩa component",
      "Kết nối backend",
      "Trang trí giao diện",
    ],
    correct: "Quản lý dữ liệu thay đổi",
  },
];

export default function QuizApp() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (answer) => {
    if (answer === questions[current].correct) {
      setScore(score + 1);
    }
    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Bài 5</h2>

      {showResult ? (
        <div>
          <h3>Kết quả</h3>
          <p>
            Bạn trả lời đúng {score}/{questions.length} câu.
          </p>
        </div>
      ) : (
        <div>
          <h4>{questions[current].question}</h4>
          {questions[current].options.map((opt, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(opt)}
              style={{ margin: "5px" }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
