import { useHttp } from '../hooks/httpHooks';
import marvelData from '../data/marvelData.json';

const useMarvelService = () => {
	const { clearError, process, setProcess } = useHttp();

	// The public Marvel API (gateway.marvel.com) is no longer available,
	// so all functions serve data from the bundled dataset
	// (see src/data/marvelData.json) keeping the same shapes.
	const _limitCharacters = 9;
	const _limitComics = 8;

	const _transformCharacter = char => {
		return {
			id: char.id,
			name: char.name,
			description: char.description
				? `${char.description.slice(0, 210)}...`
				: 'There is no description for this character',
			thumbnail: char.thumbnail.path + '.' + char.thumbnail.extension,
			homepage: char.urls[0].url,
			wiki: char.urls[1].url,
			comics: char.comics.items,
		};
	};

	const _transformComics = comics => {
		return {
			id: comics.id,
			title: comics.title,
			description: comics.description || 'There is no description',
			pageCount: comics.pageCount
				? `${comics.pageCount} p.`
				: 'No information about the number of pages',
			thumbnail: comics.thumbnail.path + '.' + comics.thumbnail.extension,
			language: comics.textObjects[0]?.language || 'en-us',
			// optional chaining operator
			price: comics.prices[0].price
				? `${comics.prices[0].price}$`
				: 'not available',
		};
	};

	const _throwNotFound = id => {
		setProcess('error');
		throw new Error(`Resource #${id} was not found in the dataset`);
	};

	const getAllCharacters = async (offset = 0) => {
		setProcess('loading');
		return marvelData.characters
			.slice(offset, offset + _limitCharacters)
			.map(_transformCharacter);
	};

	const getCharacterByName = async name => {
		setProcess('loading');
		const lowerName = name.trim().toLowerCase();
		return marvelData.characters
			.filter(char => char.name.toLowerCase() === lowerName)
			.map(_transformCharacter);
	};

	const getCharacter = async id => {
		setProcess('loading');
		const char = marvelData.characters.find(char => char.id === +id);
		if (!char) {
			return _throwNotFound(id);
		}
		return _transformCharacter(char);
	};

	const getRandomCharacter = async () => {
		setProcess('loading');
		// Only characters that have an image: half of the dataset
		// comes with the "image not available" stub
		const withImage = marvelData.characters.filter(
			char => !/image_not_available/.test(char.thumbnail.path)
		);
		const list = withImage.length ? withImage : marvelData.characters;
		const random = Math.floor(Math.random() * list.length);
		return _transformCharacter(list[random]);
	};

	const getAllComics = async (offset = 0) => {
		setProcess('loading');
		return marvelData.comics
			.slice(offset, offset + _limitComics)
			.map(_transformComics);
	};

	const getComic = async id => {
		setProcess('loading');
		const comic = marvelData.comics.find(comic => comic.id === +id);
		if (!comic) {
			return _throwNotFound(id);
		}
		return _transformComics(comic);
	};

	return {
		process,
		setProcess,
		getAllCharacters,
		getCharacter,
		getCharacterByName,
		getRandomCharacter,
		clearError,
		getAllComics,
		getComic,
	};
};

export default useMarvelService;
