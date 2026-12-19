import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import useMarvelService from '../../services/MarvelServices';
import AppBanner from '../appBanner/AppBanner';

import setContent from '../../utils/setContent';

const SinglePage = ({ Component, dataType }) => {
	const { id } = useParams();
	const [data, setData] = useState(null);
	const { getComic, getCharacter, clearError, process, setProcess } =
		useMarvelService();

	useEffect(() => {
		updateData();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [id]);

	const updateData = () => {
		clearError();

		switch (dataType) {
			case 'comic':
				getComic(id)
					.then(onDataLoaded)
					.then(() => setProcess('confirmed'));
				break;
			case 'character':
				getCharacter(id)
					.then(onDataLoaded)
					.then(() => setProcess('confirmed'));
		}
	};

	const onDataLoaded = data => {
		setData(data);
	};

	return (
		<>
			<AppBanner />
			{setContent(process, Component, data)}
		</>
	);
};

SinglePage.propTypes = {
	Component: PropTypes.func,
	dataType: PropTypes.string,
};

export default SinglePage;
