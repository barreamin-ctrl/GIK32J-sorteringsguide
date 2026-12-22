export class SorteringsModel {
    constructor() {
        // Modellens tillstånd
        this.currentQuery = "";
        this.currentCategory = "alla";
        this.items = [];
        this.isLoading = false;
        this.error = null;

        this.listeners = [];
    }

    // Registrerar lyssnare för förändringar
    subscribe(listener) {
        this.listeners.push(listener);
    }

    // Returnerar modellens aktuella tillstånd
    getState() {
        return {
            currentQuery: this.currentQuery,
            currentCategory: this.currentCategory,
            items: this.items,
            isLoading: this.isLoading,
            error: this.error
        };
    }

    // Meddelar lyssnarna när tillståndet förändras
    notify() {
        this.listeners.forEach(listener => {
            listener(this.getState());
        });
    }

    // Hämtar sorteringsinformation från backend
    async fetchItems(query = "", category = "alla") {
        this.currentQuery = query;
        this.currentCategory = category;
        this.isLoading = true;
        this.error = null;

        this.notify();

        try {
            const response = await fetch("api/items.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    query: query,
                    category: category
                })
            });

            // Kontrollerar att anropet lyckades
            if (!response.ok) {
                throw new Error("Kunde inte hämta sorteringsinformation.");
            }

            const data = await response.json();
            this.items = data.items;

        } catch (error) {
            // Hanterar fel vid hämtning
            this.error = error.message;
            this.items = [];

        } finally {
            this.isLoading = false;
            this.notify();
        }
    }
}