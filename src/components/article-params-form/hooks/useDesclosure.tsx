import { useState, useEffect } from 'react';

type UseDisclosureCallbacks = {
	onOpen?: () => void;
	onClose?: () => void;
};

export const useDisclosure = (
	initialState = false,
	{ onOpen, onClose }: UseDisclosureCallbacks = {}
) => {
	const [isOpen, setIsOpen] = useState<boolean>(initialState);

	useEffect(() => {
		setIsOpen(initialState);
	}, [initialState]);

	const open = () => {
		setIsOpen(true);
		onOpen?.();
	};

	const close = () => {
		setIsOpen(false);
		onClose?.();
	};

	const toggle = () => {
		isOpen ? close() : open();
	};

	return { isOpen, toggle, open, close };
};
