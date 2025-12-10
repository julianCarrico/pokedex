//updated code using classes


class PokeAPI {
    static BASE_URL = "https://pokeapi.co/api/v2/pokemon/";

    static async getPokemon(num) {
        const res = await fetch(`${this.BASE_URL}${num}`);
        const pokemon = await res.json();

        // Fetch species info for description
        const speciesRes = await fetch(pokemon.species.url);
        const speciesData = await speciesRes.json();

        // Fetch encounter (location) data
        const locRes = await fetch(pokemon.location_area_encounters);
        const locationsData = await locRes.json();

        const locations = locationsData.length > 0
            ? locationsData.map(loc => loc.location_area.name.replace(/-/g, ' '))
            : ["No known wild locations"];

        return {
            name: pokemon.name,
            img: pokemon.sprites.front_default,
            img2: pokemon.sprites.front_shiny,
            types: pokemon.types,
            desc: speciesData.flavor_text_entries[9].flavor_text,
            locations: locations
        };
    }
}

class PokedexApp {
    constructor(pokemonCount) {
        this.pokemonCount = pokemonCount;
        this.pokedex = {};

        // Cache DOM refs
        this.listEl = document.getElementById("pokemon-list");
        this.imageEl = document.getElementById("pokemon-img");
        this.imageEl2 = document.getElementById("pokemon-img2");
        this.typeEl = document.getElementById("pokemon-type");
        this.descEl = document.getElementById("pokemon-description");
        this.locationEl = document.getElementById("pokemon-location");
    }

    async init() {
        for (let i = 1; i <= this.pokemonCount; i++) {
            await this.loadPokemon(i);
        }

        this.updatePokemon(1);
        console.log(this.pokedex);
    }

    async loadPokemon(id) {
        const data = await PokeAPI.getPokemon(id);
        this.pokedex[id] = data;

        const item = document.createElement("div");
        item.id = id;
        item.classList.add("pokemon-name");
        item.innerText = `${id}. ${data.name.toUpperCase()}`;
        item.addEventListener("click", () => this.updatePokemon(id));

        this.listEl.append(item);
    }

    updatePokemon(id) {
        const p = this.pokedex[id];
        if (!p) return;

        // Images
        this.imageEl.src = p.img;
        this.imageEl2.src = p.img2;

        // Types
        this.typeEl.innerHTML = "";
        p.types.forEach(t => {
            const span = document.createElement("span");
            span.innerText = t.type.name.toUpperCase();
            span.classList.add("type-box", t.type.name);
            this.typeEl.append(span);
        });

        // Description
        this.descEl.innerText = p.desc;

        // Locations
        this.locationEl.innerHTML = "";
        p.locations.forEach(loc => {
            const div = document.createElement("div");
            div.classList.add("location-entry");
            div.innerText = loc;
            this.locationEl.append(div);
        });
    }
}

// Start app
window.onload = () => {
    const app = new PokedexApp(1025);
    app.init();
};



