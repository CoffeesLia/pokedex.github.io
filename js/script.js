const pokemonName   = document.querySelector('.pokemon__name');
const pokemonNumber = document.querySelector('.pokemon__number');
const pokemonImage  = document.querySelector('.pokemon__image');

const form       = document.querySelector('.form');
const input      = document.querySelector('.input__search');
const buttonPrev = document.querySelector('.btn-prev');
const buttonNext = document.querySelector('.btn-next');

let searchPokemon = 1;

const fetchPokemon = async (pokemon) => {
  try {
    const APIResponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);

    if (APIResponse.status === 200) {
      const data = await APIResponse.json();
      return data;
    }
    return null;
  } catch (error) {
    console.error('Erro ao buscar Pokémon:', error);
    return null;
  }
};

const renderPokemon = async (pokemon) => {
  pokemonName.innerHTML = 'Loading...';
  pokemonNumber.innerHTML = '';
  pokemonImage.style.display = 'none';

  const data = await fetchPokemon(pokemon);

  if (data) {
    pokemonName.innerHTML = data.name;
    pokemonNumber.innerHTML = `#${data.id}`;

    const sprite =
      data?.sprites?.versions?.['generation-v']?.['black-white']?.animated?.front_default
      || data?.sprites?.other?.['official-artwork']?.front_default
      || data?.sprites?.front_default;

    if (sprite) {
      pokemonImage.src = sprite;
      pokemonImage.style.display = 'block';
    } else {
      pokemonImage.style.display = 'none';
    }

    input.value = '';
    searchPokemon = data.id;
  } else {
    pokemonImage.style.display = 'none';
    pokemonName.innerHTML = 'Not found :c';
    pokemonNumber.innerHTML = '';
  }
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const term = input.value.trim().toLowerCase();
  if (term) {
    renderPokemon(term);
  }
});

buttonPrev.addEventListener('click', () => {
  if (searchPokemon > 1) {
    searchPokemon -= 1;
    renderPokemon(searchPokemon);
  }
});

buttonNext.addEventListener('click', () => {
  searchPokemon += 1;
  renderPokemon(searchPokemon);
});

renderPokemon(searchPokemon);
