import "react-toastify/dist/ReactToastify.css";

interface Props {
  message: string;
}

function InfoToaster(props: Props) {
  const { message } = props;

  return (
    <div className="tw-relative tw-space-y-2 tw-rounded tw-border tw-border-solid tw-border-black tw-bg-white tw-p-3">
      <div className="tw-text-left tw-text-[14px] tw-text-black">{message}</div>
    </div>
  );
}

export default InfoToaster;
