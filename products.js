export let products = [];

export async function loadProducts() {

    try {

        const response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        products = data.map((product) => {
            return {
                id: product.id,
                name: product.title,
                price: product.price,
                category: product.category,
                description: product.description,
                image: product.image
            };
        });

        return products;

    } catch (error) {

        console.log("Failed to load products:", error);
        return [];

    }
}
//API
//  ↓
// fetch()
//  ↓
// JSON
//  ↓
// map()
//  ↓
// products