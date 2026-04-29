import { ISubscriber } from '~/types';

const DEFAULT_ALREADY_SUBSCRIBED = 658;

export const useSubscriber = () => {
	const isLoading = ref(false);
	const hasSubmited = ref(false);
	const alreadySubscribed = ref(DEFAULT_ALREADY_SUBSCRIBED);

	const { create } = useStrapi<ISubscriber>();

	const submitForm = async (data: any) => {
		// Honeypot checks whether is bot
		if (data.accept_terms) {
			hasSubmited.value = true;

			return;
		}
		isLoading.value = true;

		try {
			await create('create-mail', {
				name: data.name,
				email: data.email,
				message: data.message,
			});

			hasSubmited.value = true;
		} catch (error) {
			console.error(error);
		} finally {
			isLoading.value = false;
		}
	};

	return {
		alreadySubscribed,
		isLoading,
		hasSubmited,
		submitForm,
	};
};
