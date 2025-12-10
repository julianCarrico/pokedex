//orginal code

// const pokemonCount = 1025
// var pokedex = {} // {1 : {"name" : "bulbsaur", "img" : url, "type" : ["grass", "poison"], "desc" : "...."}}

// window.onload = async function () {
//     //getPokemon(1)
//     for (let i = 1; i <= pokemonCount; i++) {
//         await getPokemon(i)
//         //<div></div
//         let pokemon = document.createElement('div')
//         pokemon.id = i
//         pokemon.innerText = i.toString() + '. ' + pokedex[i].name.toUpperCase()
//         pokemon.classList.add('pokemon-name')
//         pokemon.addEventListener('click', updatePokemon)
//         document.getElementById('pokemon-list').append(pokemon)
//     }

//     document.getElementById('pokemon-description').innerText = pokedex[0]['desc']
//     // document.getElementById('pokemon-location').innerText = pokedex[0]['location']


//     console.log(pokedex)
// }

// async function getPokemon(num) {
//     let url = 'https://pokeapi.co/api/v2/pokemon/' + num.toString()

//     let res = await fetch(url)
//     let pokemon = await res.json()
//     // console.log(pokemon)
//     let pokemonName = pokemon.name
//     let pokemonType = pokemon.types
//     let pokemonImg = pokemon.sprites.front_default
//     let pokemonImg2 = pokemon.sprites.front_shiny


//     res = await fetch(pokemon['species']['url'])
//     let pokemonDesc = await res.json()
//     //console.log(pokemonDesc)
//     pokemonDesc = pokemonDesc['flavor_text_entries'][9]['flavor_text']

//     // let res2 = await fetch(pokemon['location_area_encounters']['url'])
//     // let pokemonLocation = await res2.json()



//     pokedex[num] = { "name": pokemonName, "img": pokemonImg, 'img2': pokemonImg2, "types": pokemonType, "desc": pokemonDesc }

// }

// function updatePokemon() {
//     document.getElementById('pokemon-img').src = pokedex[this.id]['img']
//     document.getElementById('pokemon-img2').src = pokedex[this.id]['img2']

//     //clear previous type
//     let typesDiv = document.getElementById('pokemon-type')
//     while (typesDiv.firstChild) {
//         typesDiv.firstChild.remove()
//     }

//     //update type
//     let types = pokedex[this.id]['types']
//     for (let i = 0; i < types.length; i++) {
//         let type = document.createElement('span')
//         type.innerText = types[i]['type']['name'].toUpperCase()
//         type.classList.add('type-box')
//         type.classList.add(types[i]['type']['name']) //adds background color and font color
//         typesDiv.append(type)
//     }

//     //update description
//     document.getElementById('pokemon-description').innerText = pokedex[this.id]['desc']
// } 