onEvent("button", "click", function () {


    async function query(data) {
        const response = await fetch(
            "https://router.huggingface.co/v1/chat/completions",
            {
                headers: {
                    Authorization: `Bearer ${HF_TOKEN}`,
                    "Content-Type": "application/json",
                },
                method: "POST",
                body: JSON.stringify(data),
            }
        );
        const result = await response.json();
        return result;
    }

    query({
        messages: [
            {
                role: "user",
                content: "How do I make scrambled eggs?",
            },
        ],
        model: "meta-llama/Llama-3.3-70B-Instruct:together",
    }).then((response) => {
        console.log(JSON.stringify(response));
    });
});