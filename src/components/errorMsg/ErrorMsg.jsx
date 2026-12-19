import "./errorMsg.scss";

export const ErrorMsg = () => {
	return (
		<img
			src={`${import.meta.env.BASE_URL}error.gif`}
			alt="Error"
			className="loading-error"
		/>
	);
};
