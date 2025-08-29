/** @format */

import { useEffect, useState } from "react";
import { checkHeading, replaceHeadingStarts } from "../helper";
import SyntaxHighlighter from "react-syntax-highlighter";
import { dark } from "react-syntax-highlighter/dist/esm/styles/prism";
import ReactMarkdown from "react-markdown";

const Answer = ({ ans, index, totalResult, type }) => {
  const [heading, setHeading] = useState(false);
  const [answer, setAnswer] = useState(ans);

  useEffect(() => {
    if (checkHeading(ans)) {
      setHeading(true);
      setAnswer(replaceHeadingStarts(ans));
    }
  }, [ans]);

  const renderer = {
    code({ node, inline, className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || "");
      return !inline && match ? (
        <SyntaxHighlighter
          {...props}
          children={String(children).replace(/\n$/, "")}
          language={match[1]}
          style={dark}
          preTag="div"
        />
      ) : (
        <code>{children}</code>
      );
    },
  };

  return (
    <>
      {index === 0 && totalResult > 1 ? (
        <span className="pt-2 text-xl block text-white break-words max-w-full sm:max-w-[90vw] md:max-w-[60vw]">
          {answer}
        </span>
      ) : heading ? (
        <span className="pt-2 text-lg block text-white break-words max-w-full sm:max-w-[90vw] md:max-w-[60vw]">
          <ReactMarkdown components={renderer}> </ReactMarkdown>
          {answer}
        </span>
      ) : (
        <span
          className={`${
            type === "q" ? "pl-1" : "pl-5"
          } break-words max-w-full sm:max-w-[90vw] md:max-w-[60vw]`}
        >
          {answer}
        </span>
      )}
    </>
  );
};
export default Answer;
