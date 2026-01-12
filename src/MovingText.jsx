
// import { useEffect, useState } from "react";

// function MovingText({ text, speed = 100 }) {
//   const [displayedText, setDisplayedText] = useState("");
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     if (index < text.length) {
//       const timeout = setTimeout(() => {
//         setDisplayedText(prev => prev + text[index]);
//         setIndex(prev => prev + 1);
//       }, speed);

//       return () => clearTimeout(timeout);
//     }
//   }, [index, text, speed]);

//  return (
//   <span>
//     {displayedText}
//     <span className="cursor">|</span>
//   </span>
// );

// }

// export default MovingText;
 
import { useEffect, useState } from "react";

function MovingText({ texts = [], speed = 150, pause = 1000 }) {
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0); // index of character in current text
  const [textIndex, setTextIndex] = useState(0); // index of current text in array
  const [isDeleting, setIsDeleting] = useState(false);

  const currentText = texts[textIndex];

  useEffect(() => {
    let timeout;

    if (!isDeleting && index < currentText.length) {
      // Typing
      timeout = setTimeout(() => {
        setDisplayedText(prev => prev + currentText[index]);
        setIndex(prev => prev + 1);
      }, speed);
    } else if (isDeleting && index > 0) {
      // Deleting
      timeout = setTimeout(() => {
        setDisplayedText(prev => prev.slice(0, -1));
        setIndex(prev => prev - 1);
      }, speed / 2);
    } else if (!isDeleting && index === currentText.length) {
      // Pause at the end before deleting
      timeout = setTimeout(() => setIsDeleting(true), pause);
    } else if (isDeleting && index === 0) {
      // Move to next text
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % texts.length); // loop back to first text
      }, pause);
    }

    return () => clearTimeout(timeout);
  }, [index, isDeleting, currentText, texts.length, speed, pause]);

  return (
    <span style={{ fontSize: "36px", fontWeight: "bold", color:"#6da300" }}>
      {displayedText}
      <span className="cursor">|</span>
    </span>
  );
}

export default MovingText;

