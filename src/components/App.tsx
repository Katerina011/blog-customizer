import clsx from 'clsx';
import { CSSProperties, useState, useMemo } from 'react';
import { Article } from './article';
import { ArticleParamsForm } from './article-params-form';
import {
	defaultArticleState,
	ArticleStateType,
} from '../constants/articleProps';

import 'src/styles/index.scss';
import styles from 'src/styles/index.module.scss';

export const App = () => {
	const [articleState, setArticleState] =
		useState<ArticleStateType>(defaultArticleState);

	const handleSubmit = (newState: ArticleStateType) => {
		setArticleState(newState);
	};

	const handleReset = () => {
		setArticleState(defaultArticleState);
	};
	const style = useMemo(
		() => ({
			'--font-family': articleState.fontFamilyOption.value,
			'--font-size': articleState.fontSizeOption.value,
			'--font-color': articleState.fontColor.value,
			'--container-width': articleState.contentWidth.value,
			'--bg-color': articleState.backgroundColor.value,
		}),
		[articleState]
	);

	return (
		<main className={clsx(styles.main)} style={style as CSSProperties}>
			<ArticleParamsForm onSubmit={handleSubmit} onReset={handleReset} />
			<Article />
		</main>
	);
};
