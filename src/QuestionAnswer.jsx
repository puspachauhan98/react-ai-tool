/** @format */

import React from "react";
import Answer from "./components/Answer";

function QuestionAnswer({ item, index }) {
  if (item.type === "q") {
    // Question: right side, responsive width and padding
    return (
      <li
        key={`q-${index}`}
        className="text-right p-1 sm:p-2 md:p-3 border-8 dark:bg-zinc-700 dark:border-zinc-700 w-fit max-w-[90vw] sm:max-w-[70vw] md:max-w-[50vw] rounded-tl-3xl rounded-br-3xl rounded-bl-3xl bg-red-100 border-red-100 ml-auto flex justify-end break-words"
      >
        <Answer
          ans={item.text}
          totalResult={1}
          index={index}
          type={item.type}
        />
      </li>
    );
  } else {
    // Answer: left side, responsive width and padding
    return item.text.map((ansItem, ansIndex) => (
      <li
        key={`a-${index}-${ansIndex}`}
        className="text-left p-1 sm:p-2 md:p-3 max-w-[90vw] sm:max-w-[70vw] md:max-w-[50vw] break-words"
      >
        <Answer
          ans={ansItem}
          totalResult={item.text.length}
          index={ansIndex}
          type={item.type}
        />
      </li>
    ));
  }
}

export default QuestionAnswer;
