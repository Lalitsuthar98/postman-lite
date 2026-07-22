import { useState, useEffect } from "react";
import Navbar from "../components/Navbar/Navbar";
import RequestPanel from "../components/RequestPanel/RequestPanel";
import ResponsePanel from "../components/ResponsePanel/ResponsePanel";
import HistoryPanel from "../components/HistoryPanel/HistoryPanel";

function Home() {

    const [method, setMethod] = useState("GET");
    const [url, setUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [responseData, setResponseData] = useState(null);
    const [status, setStatus] = useState("");
    const [time, setTime] = useState("");
    const [size, setSize] = useState("");
    const [error, setError] = useState("");
    const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
    });
    useEffect(() => {

    document.body.style.backgroundColor =
        theme === "dark"
            ? "#202124"
            : "#f5f5f5";

    }, [theme]);
    const [history, setHistory] = useState(() => {
    
    return JSON.parse(
        localStorage.getItem("history")
    ) || [];

});
    const handleRequest = async ({ method, url,headers, body }) => {
       const requestHistory = {
    method,
    url,
    headers,
    body,
   time: new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
})
};

const updatedHistory = [

    ...history,

    requestHistory

];

setHistory(updatedHistory);

localStorage.setItem(

    "history",

    JSON.stringify(updatedHistory)

);
setLoading(true);

try {
    const response = await fetch("http://localhost:3000/api/request", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        url,
        method,
        headers,
        body
    })
});


// Check response content type
const contentType = response.headers.get("content-type");

let data;

if (contentType && contentType.includes("application/json")) {
    data = await response.json();
} else {
    data = await response.text();
}
setError("");
setResponseData(data);
setStatus(response.status);
setTime(response.headers.get("X-Response-Time"));
setSize(response.headers.get("X-Response-Size"));
setLoading(false);

        } catch (error) {

            console.log(error);
            setError(error.message);
            setLoading(false);
        }

    };
    const handleHistoryClick = (request) => {
    setMethod(request.method);
    setUrl(request.url);
    };
    const toggleTheme = () => {

    const newTheme =

        theme === "light"

        ? "dark"

        : "light";

    setTheme(newTheme);

    localStorage.setItem("theme", newTheme);

};
    return (
       <div className={theme}>

    <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
    />

    <HistoryPanel
        history={history}
        setHistory={setHistory}
        onHistoryClick={handleHistoryClick}
    />

    <RequestPanel
        method={method}
        setMethod={setMethod}
        url={url}
        setUrl={setUrl}
        loading={loading}
        onSend={handleRequest}
    />

    <ResponsePanel
        responseData={responseData}
        status={status}
        time={time}
        size={size}
    />

</div>
    );
}

export default Home;