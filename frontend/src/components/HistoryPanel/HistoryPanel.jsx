import { useEffect, useState } from "react";
import "./HistoryPanel.css";

function HistoryPanel({
    history,
    setHistory,
    onHistoryClick
}) {

    const handleClearHistory = () => {

    localStorage.removeItem("history");

    setHistory([]);

};


   return (
    <div className="history-panel">

    <div className="history-header">

        <h2>Request History</h2>

        <button
            className="clear-btn"
            onClick={handleClearHistory}
        >
            Clear All
        </button>

    </div>

   <div className="history-list">

    {
        history.length === 0 ?

        (

            <div className="empty-history">

                <h3>No Request History</h3>

                <p>
                    Start sending API requests to
                    build your history.
                </p>

            </div>

        )

        :

        (

            history.map((item,index)=>(

                <div
    className="history-card"
    key={index}
    onClick={() => onHistoryClick(item)}
>

    <div className="history-top">

        <span
            className={`method ${item.method.toLowerCase()}`}
        >
            {item.method}
        </span>

        <span className="history-time">
            🕒 {item.time}
        </span>

    </div>

    <p className="history-url">
        {item.url}
    </p>

</div>

            ))

        )

    }

</div>

</div>
);
}

export default HistoryPanel;