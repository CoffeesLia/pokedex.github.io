// 1. GARANTA QUE AS CLASSES AQUI BATE EXATAMENTE COM O SEU HTML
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
    return null;
  }
};

const renderPokemon = async (pokemon) => {
  // Previne que a tela mostre undefined enquanto carrega
  pokemonName.innerHTML = 'Loading...';
  pokemonNumber.innerHTML = '#000';
  pokemonImage.style.display = 'none';

  const data = await fetchPokemon(pokemon);

  // Se os dados existirem e o nome não for undefined
  if (data && data.name) {
    
    // 2. CORREÇÃO DO SPRITE: Tenta o animado, depois o artwork, depois o padrão
    let spriteURL = data.sprites?.versions?.['generation-v']?.['black-white']?.animated?.front_default;
    
    if (!spriteURL) {
      spriteURL = data.sprites?.other?.['official-artwork']?.front_default;
    }
    if (!spriteURL) {
      spriteURL = data.sprites?.front_default;
    }

    // Só aplica a imagem se a URL for válida
    if (spriteURL) {
      pokemonImage.src = spriteURL;
      pokemonImage.style.display = 'block';
    } else {
      pokemonImage.style.display = 'none';
    }

    // 3. Atualiza os textos (removendo o undefined)
    pokemonName.innerHTML = data.name;
    pokemonNumber.innerHTML = `#${data.id}`;

    input.value = '';
    searchPokemon = data.id;
  } else {
    // Se não achar o pokémon ou der erro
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
