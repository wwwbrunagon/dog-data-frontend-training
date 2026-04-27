import React, { useState, useEffect } from 'react';
import DogCard from '../DogCard/DogCard';
import SearchBar from '../SearchBar/SearchBar';
import styles from './DogList.module.css';
import { fetchDogBreeds } from '../../service/dogService.js';

const DogList = () => {
	const [dogs, setDogs] = useState([]);

	useEffect(() => {
		const getDogsBreeds = async () => {
			try {
				const dogBreeds = await fetchDogBreeds();
				setDogs(dogBreeds);
			} catch (error) {
				console.error('Failed to fetch dog breeds:', error);
			}
		};

		getDogsBreeds();
	}, []);

	return (
		<div className={styles.wrapper}>
			<SearchBar />
			<div className={styles.container}>
				<DogCard
					key={dog.id}
					breed={dog.attributes.name}
					description={dog.attributes.description}
					image={dog.attributes.image}
				/>

				{/* Dogs noResults */}

				{/* Dogs loading */}
			</div>
		</div>
	);
};

export default DogList;
