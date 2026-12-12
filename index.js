fetch('index.json')
    .then(response => response.json())
    .then(data => {
        document.getElementById('appledescription').textContent = index
        document.getElementById('samsungdescription')
    })