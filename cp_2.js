const apiUrl = 'https://www.course-api.com/javascript-store-products';


function fetchProductsThen() {
    fetch(apiUrl)
        .then(response => {
            if (!response.ok) throw new Error('Network response was not ok');
            return response.json();
        })
        .then(products => {
            console.log("--- Products from fetchProductsThen ---");
            products.forEach(product => {
                console.log(product.fields.name);
            });
        })
        .catch(error => {
            console.error("Error in fetchProductsThen:", error);
        });
}


async function fetchProductsAsync() {
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error('Failed to fetch products');
        
        const products = await response.json();
        displayProducts(products);
    } catch (error) {
        handleError(error);
    }
}


function displayProducts(products) {
    const container = document.getElementById('product-container');
    if (!container) return;
    
    container.innerHTML = ''; 

    
    const topProducts = products.slice(0, 5);

    topProducts.forEach(product => {
        const { name, price, image } = product.fields;
        const imageUrl = image[0].url;
        
       
        const formattedPrice = (price / 100).toFixed(2);

        const productCard = document.createElement('div');
        productCard.classList.add('product-card');

        productCard.innerHTML = `
            <img src="${imageUrl}" alt="${name}">
            <h3>${name}</h3>
            <p>$${formattedPrice}</p>
        `;

        container.appendChild(productCard);
    });
}


function handleError(error) {
    console.log(`An error occurred: ${error.message}`);
    const container = document.getElementById('product-container');
    if (container) {
        container.innerHTML = `<p style="color: red;">An error occurred: ${error.message}</p>`;
    }
}


document.addEventListener('DOMContentLoaded', () => {
    fetchProductsThen();
    fetchProductsAsync();
});