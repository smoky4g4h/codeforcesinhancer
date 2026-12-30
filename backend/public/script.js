async function testing(){

    const backendresponse = (await fetch('/api/test')).json();
    console.log(backendresponse.messege);


};

async function check(){
    let handel1 = document.getElementById('handel').value.trim();
    if(!handel1){
        return;
    }

    
    const response = await fetch('/api/check', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            handle: handel1
        })
    });
    const data = await response.json();
    console.log(data);
}
// testing();
