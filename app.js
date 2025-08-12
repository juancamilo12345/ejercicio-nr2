const result = document.getElementById("result");
        const input = document.getElementById("pokemonName");
        const button = document.getElementById("searchPokemon");

        button.addEventListener("click", async () => {
            const name = input.value.toLowerCase().trim();
            if (!name) {
                result.innerHTML = "<p>Por favor, escribe un nombre.</p>";
                return;
            }

            try {
                const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
                if (!res.ok) throw new Error("Pokémon no encontrado");
                
                const data = await res.json();

                result.innerHTML = `
                    <h2>${data.name.toUpperCase()}</h2>
                    <img src="${data.sprites.front_default}" alt="${data.name}">
                    <p><strong>Altura:</strong> ${data.height}</p>
                    <p><strong>Peso:</strong> ${data.weight}</p>
                    <p><strong>Habilidades:</strong> ${data.abilities.map(a => a.ability.name).join(", ")}</p>
                `;
            } catch (error) {
                result.innerHTML = `<p style="color:red;">${error.message}</p>`;
            }
        });