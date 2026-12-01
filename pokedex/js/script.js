if (window.parent !== window) {
  document.documentElement.classList.add("embedded-pokedex");
}

const pokemonName = document.querySelector('.pokemon__name');
const pokemonNumber = document.querySelector('.pokemon__number');
const pokemonImage = document.querySelector('.pokemon__image');

const form = document.querySelector('.form');
const input = document.querySelector('.input__search');
const buttonPrev = document.querySelector('.btn-prev');
const buttonNext = document.querySelector('.btn-next');

let searchPokemon = 1;
let activeRequestId = 0;

const fetchPokemon = async (pokemon) => {
  const APIResponse = await fetch(`${window.POKEAPI_BASE_URL}/pokemon/${pokemon}`);

  if (APIResponse.status === 200) {
    const data = await APIResponse.json();
    return data;
  }
}

const renderPokemon = async (pokemon) => {
  const requestId = ++activeRequestId;

  pokemonName.textContent = 'Loading...';
  pokemonNumber.textContent = '';

  const data = await fetchPokemon(pokemon);

  if (requestId !== activeRequestId) return;

  if (data) {
    pokemonImage.style.display = 'block';
    pokemonName.textContent = data.name;
    pokemonNumber.textContent = data.id;
    const spriteUrl = data['sprites']?.['versions']?.['generation-v']?.['black-white']?.['animated']?.['front_default'];
    pokemonImage.src = spriteUrl && /^https?:\/\//i.test(spriteUrl) ? spriteUrl : (data.sprites?.front_default || '');
    input.value = '';
    searchPokemon = data.id;
  } else {
    pokemonImage.style.display = 'none';
    pokemonName.textContent = 'Not found :c';
    pokemonNumber.textContent = '';
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  renderPokemon(input.value.toLowerCase());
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
