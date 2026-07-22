import "./RequestPanel.css";
import { useState } from "react";

function RequestPanel({
    method,
    setMethod,
    url,
    setUrl,
    loading,
    onSend
     }) {

   
    const [params, setParams] = useState([
    {
        key: "",
        value: ""
    }
    ]);
    const [headers, setHeaders] = useState([
    {
        key:"",
        value:""
    }
    ]);
    const [requestBody, setRequestBody] = useState(`{
    
    }`);
    const [activeTab, setActiveTab] = useState("params");

    const handleParamChange = (index, field, value) => {

    const updatedParams = [...params];

    updatedParams[index][field] = value;

    setParams(updatedParams);

};

const addParam = () => {

    setParams([
        ...params,
        {
            key:"",
            value:""
        }
    ]);

};

const deleteParam = (index)=>{

    const updated = params.filter((_,i)=>i!==index);

    setParams(updated);

};

const handleHeaderChange = (index, field, value) => {

    const updatedHeaders = [...headers];

    updatedHeaders[index][field] = value;

    setHeaders(updatedHeaders);

};

const addHeader = () => {

    setHeaders([
        ...headers,
        {
            key:"",
            value:""
        }
    ]);

};

const deleteHeader = (index) => {

    const updatedHeaders = headers.filter((_, i) => i !== index);

    setHeaders(updatedHeaders);

};


    return (

        <section className="request-panel">

            <div className="request-bar">

                <select
                    value={method}
                    onChange={(e) => setMethod(e.target.value)}
                >

                    <option>GET</option>
                    <option>POST</option>
                    <option>PUT</option>
                    <option>PATCH</option>
                    <option>DELETE</option>

                </select>

                <input
                    type="text"
                    placeholder="Enter API URL..."
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                />

                <button
                    disabled={loading}
                    onClick={() => {

    let parsedBody = {};

    if (
        method === "POST" ||
        method === "PUT" ||
        method === "PATCH"
    ) {

        try {

            parsedBody = JSON.parse(requestBody);

        } catch {

            alert("Invalid JSON");

            return;

        }

    }

    let finalUrl = url;

const validParams = params.filter(
    (param) =>
        param.key.trim() !== "" &&
        param.value.trim() !== ""
);

if (validParams.length > 0) {

    const queryString = validParams
        .map((param) =>
            `${encodeURIComponent(param.key)}=${encodeURIComponent(param.value)}`
        )
        .join("&");

    if (url.includes("?")) {
        finalUrl = `${url}&${queryString}`;
    } else {
        finalUrl = `${url}?${queryString}`;
    }
}

const headersObject = {};

headers.forEach((header) => {

    if (
        header.key.trim() !== "" &&
        header.value.trim() !== ""
    ) {

        headersObject[header.key] = header.value;

    }

});

onSend({

    method,
    url: finalUrl,
    headers: headersObject,
    body: parsedBody

});

}}
                >
                    {loading ? "⏳ Sending..." : "Send"}
                </button>

            </div>

            <div className="tabs">

    <button
        className={activeTab==="params" ? "active-tab" : ""}
        onClick={()=>setActiveTab("params")}
    >
        Params
    </button>

    <button
        className={activeTab==="headers" ? "active-tab" : ""}
        onClick={()=>setActiveTab("headers")}
    >
        Headers
    </button>

    <button
        className={activeTab==="body" ? "active-tab" : ""}
        onClick={()=>setActiveTab("body")}
    >
        Body
    </button>

</div>

{
activeTab==="params" && (          
<div className="params-container">

      <h3>Query Parameters</h3>

     {

        params.map((param,index)=>(

            <div
                className="param-row"
                key={index}
            >

                <input

                    placeholder="Key"

                    value={param.key}

                    onChange={(e)=>
                        handleParamChange(
                            index,
                            "key",
                            e.target.value
                        )
                    }

                />

                <input

                    placeholder="Value"

                    value={param.value}

                    onChange={(e)=>
                        handleParamChange(
                            index,
                            "value",
                            e.target.value
                        )
                    }

                />

                <button
                    className="delete-btn"
                    onClick={()=>deleteParam(index)}
                >

                    ✕

                </button>

            </div>

        ))

     }

     <button
        className="add-btn"
        onClick={addParam}
     >

        + Add Parameter

     </button>

     </div>

)
}
{
activeTab==="headers" && (

<div className="params-container">

    <h3>Headers</h3>

    {

        headers.map((header,index)=>(

            <div
                className="param-row"
                key={index}
            >

                <input

                    placeholder="Header Name"

                    value={header.key}

                    onChange={(e)=>
                        handleHeaderChange(
                            index,
                            "key",
                            e.target.value
                        )
                    }

                />

                <input

                    placeholder="Header Value"

                    value={header.value}

                    onChange={(e)=>
                        handleHeaderChange(
                            index,
                            "value",
                            e.target.value
                        )
                    }

                />

                <button
                    className="delete-btn"
                    onClick={()=>deleteHeader(index)}
                >

                    ✕

                </button>

            </div>

        ))

    }

    <button
        className="add-btn"
        onClick={addHeader}
    >

        + Add Header

    </button>

</div>

)
}
{
activeTab==="body" && (

<div className="params-container">

    <h3>Request Body</h3>

    <textarea

        rows="12"

        value={requestBody}

        onChange={(e)=>setRequestBody(e.target.value)}

        placeholder="Enter JSON"

    />

</div>

)
}
            

        </section>

    );
}

export default RequestPanel;