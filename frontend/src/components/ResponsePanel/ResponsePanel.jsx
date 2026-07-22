import "./ResponsePanel.css";

function ResponsePanel({

    responseData,
    status,
    time,
    size,
    error
    

}) {

    return (

        <section className="response-panel">

            <div className="response-info">

                <div className="badge success">
                    Status : {status || "--"}
                </div>

                <div className="badge">
                    Time : {time || "--"}
                </div>

                <div className="badge">
                    Size : {size || "--"}
                </div>

            </div>

            <div className="response-box">

                <h3>Response</h3>

                <pre>

{
    error
    ?

    `❌ ${error}`

    :

    responseData
        ?

        JSON.stringify(responseData, null, 2)

        :

        "No Response"

}

</pre>

            </div>

        </section>

    );

}

export default ResponsePanel;