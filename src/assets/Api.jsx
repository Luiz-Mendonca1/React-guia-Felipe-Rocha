import React, { useEffect } from 'react';

function API() {
    useEffect(() => {
        const ApiGlobal = async () => {
            const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10', {
                method: 'GET'
            });
            const data = await res.json();
            console.log(data);
        };
        ApiGlobal();
    }, []);

    return <h1>API no console</h1>;
}

export default API;