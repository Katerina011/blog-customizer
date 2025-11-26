import styles from './ArticleParamsForm.module.scss';
import clsx from 'clsx';
import { useRef, useState } from 'react';
import { useClickAway } from 'react-use';
import { useDisclosure } from './hooks/useDesclosure';

import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Text } from 'src/ui/text';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';

import {
	ArticleStateType,
	defaultArticleState,
	fontFamilyOptions,
	fontSizeOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
} from 'src/constants/articleProps';

export const ArticleParamsForm = ({
	onSubmit,
	onReset,
}: {
	onSubmit: (state: ArticleStateType) => void;
	onReset: () => void;
}) => {
	const { isOpen, toggle } = useDisclosure(false);

	const formRef = useRef<HTMLFormElement>(null);

	const [formState, setFormState] =
		useState<ArticleStateType>(defaultArticleState);

	useClickAway(formRef, () => {
		if (isOpen) toggle();
	});

	const updateField = <K extends keyof ArticleStateType>(
		field: K,
		value: ArticleStateType[K]
	) => {
		console.log(`Поле ${field} обновлено:`, value);
		setFormState((prev) => ({ ...prev, [field]: value }));
	};

	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={toggle} />
			<aside
				className={clsx(styles.container, {
					[styles.container_open]: isOpen,
				})}
				ref={formRef}>
				<form
					className={styles.form}
					onSubmit={(e) => {
						e.preventDefault();
						onSubmit(formState);
					}}>
					<Text as='h2' size={31} weight={800} uppercase>
						Настройки статьи
					</Text>

					<Select
						title='Шрифт'
						options={fontFamilyOptions}
						selected={formState.fontFamilyOption}
						onChange={(option) => updateField('fontFamilyOption', option)}
					/>

					<RadioGroup
						title='Размер шрифта'
						name='fontSize'
						options={fontSizeOptions}
						selected={formState.fontSizeOption}
						onChange={(option) => updateField('fontSizeOption', option)}
					/>

					<Select
						title='Цвет шрифта'
						options={fontColors}
						selected={formState.fontColor}
						onChange={(option) => updateField('fontColor', option)}
					/>

					<Separator />

					<Select
						title='Цвет фона'
						options={backgroundColors}
						selected={formState.backgroundColor}
						onChange={(option) => updateField('backgroundColor', option)}
					/>

					<Select
						title='Ширина контента'
						options={contentWidthArr}
						selected={formState.contentWidth}
						onChange={(option) => updateField('contentWidth', option)}
					/>

					<div className={styles.bottomContainer}>
						<Button
							title='Сбросить'
							htmlType='reset'
							type='clear'
							onClick={() => {
								onReset();
							}}
						/>
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
