/** @format */

function RecentSearch({ recentHistory, setRecentHistory, setSelectedHistory }) {
  const clearHistory = () => {
    localStorage.clear();
    setRecentHistory([]);
  };
  const clearSelectedHistory = (selectedItem) => {
    let history = JSON.parse(localStorage.getItem("history"));
    console.log(history);
    history = history.filter((item) => {
      if (item != selectedItem) return item;
    });
    setRecentHistory(history);
    localStorage.setItem("history", JSON.stringify(history));
  };
  return (
    <>
      <div className="col-span-1 dark:bg-zinc-800  bg-red-100 pt-3">
        <h1 className="text-xl dark:text-white text-zinc-800 flex text-center justify-center">
          {" "}
          <span className="gap-1"> Recent Search </span>
          <button
            className="cursor-pointer bg-white dark:bg-zinc-500"
            onClick={clearHistory}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="20px"
              viewBox="0 -960 960 960"
              width="20px"
              fill="#1f1f1f"
            >
              <path d="M312-144q-29.7 0-50.85-21.15Q240-186.3 240-216v-480h-48v-72h192v-48h192v48h192v72h-48v479.57Q720-186 698.85-165T648-144H312Zm336-552H312v480h336v-480ZM384-288h72v-336h-72v336Zm120 0h72v-336h-72v336ZM312-696v480-480Z" />
            </svg>
          </button>
        </h1>
        <ul className="test-sm overflow-auto  mt-2 ">
          {recentHistory &&
            recentHistory.map((item, idx) => (
              <div className="flex justify-between pr-3 py-1">
                <li
                  onClick={() => setSelectedHistory(item)}
                  className="pl-3 px-5 truncate cursor-pointer w-full text-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-700 dark:hover:text-zinc-200 hover:text-zinc-800 hover:bg-red-200"
                  key={idx}
                >
                  {item}
                </li>
                <button
                  className="cursor-pointer bg-white hover:bg-amber-50 dark:bg-zinc-600 "
                  onClick={() => clearSelectedHistory(item)}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="20px"
                    viewBox="0 -960 960 960"
                    width="20px"
                    fill="#1f1f1f"
                  >
                    <path d="M312-144q-29.7 0-50.85-21.15Q240-186.3 240-216v-480h-48v-72h192v-48h192v48h192v72h-48v479.57Q720-186 698.85-165T648-144H312Zm336-552H312v480h336v-480ZM384-288h72v-336h-72v336Zm120 0h72v-336h-72v336ZM312-696v480-480Z" />
                  </svg>
                </button>
              </div>
            ))}
        </ul>
      </div>
    </>
  );
}

export default RecentSearch;
